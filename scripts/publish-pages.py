"""Publish the exact tested dist tree to the existing GitHub Pages main branch.
Credentials stay in memory. No hosting settings or billing changes are made.
"""
from pathlib import Path
import concurrent.futures, hashlib, json, os, subprocess, sys, urllib.request, urllib.error, time
ROOT=Path(__file__).resolve().parent.parent
os.chdir(ROOT)
os.environ['GIT_TERMINAL_PROMPT']='0'
os.environ['GCM_INTERACTIVE']='never'
FOLDER=ROOT/'.cache/releases/Redesign20261201'
FOLDER.mkdir(parents=True,exist_ok=True)
PLAN=FOLDER/'plan.json'
REPO='yaserarslan-data/katovia.com'
BASE_URL='https://katovia.com/'
opener=urllib.request.build_opener(urllib.request.ProxyHandler({}))

def git(*args,input=None,env=None):
    return subprocess.check_output(['git',*args],input=input,env=env).decode().strip()

def api(path):
    result=subprocess.run(['git','credential','fill'],input='protocol=https\nhost=github.com\n\n',text=True,capture_output=True,check=True)
    credential=dict(line.split('=',1) for line in result.stdout.splitlines() if '=' in line)
    token=credential.get('password')
    assert token,'GitHub credential unavailable'
    request=urllib.request.Request('https://api.github.com/repos/'+REPO+'/'+path,headers={'Authorization':'Bearer '+token,'User-Agent':'Katovia-release','Accept':'application/vnd.github+json'})
    with opener.open(request,timeout=30) as response:return json.load(response)

def settings():
    value=api('pages')
    assert value['source']=={'branch':'main','path':'/'} and value['cname']=='katovia.com' and value['public'] and value['https_enforced'],'Unexpected Pages settings'
    return {k:value[k] for k in ['source','cname','public','https_enforced']}

def remote():return git('ls-remote','origin','refs/heads/main').split()[0]
def digest(data):return hashlib.sha256(data).hexdigest()
def payloads():
    result={path.relative_to(ROOT/'dist').as_posix():path.read_bytes() for path in (ROOT/'dist').rglob('*') if path.is_file()}
    result['.nojekyll']=b''
    assert result.get('CNAME',b'').strip()==b'katovia.com'
    assert not any(p.startswith(('src/','node_modules/','tools/','lab/','laboratuvar/','mysteries/','v2/','p/','robot-rig/','game-builds/port-404-8/')) for p in result)
    assert sum(p.startswith(('play/','tr/play/')) and p.endswith('/index.html') for p in result)>=30
    return result

def save(plan):PLAN.write_text(json.dumps(plan,indent=2)+'\n')
def public(path,sha):
    request=urllib.request.Request(BASE_URL+path+'?release='+sha[:12],headers={'User-Agent':'Katovia-live-QA','Cache-Control':'no-cache'})
    for attempt in range(4):
        try:
            with opener.open(request,timeout=30) as response:return response.read()
        except urllib.error.HTTPError as error:
            if error.code not in [429,500,502,503,504] or attempt==3:raise
            time.sleep(1+attempt)

mode=sys.argv[1]
if mode=='prepare':
    assert git('remote','get-url','origin')=='https://github.com/'+REPO+'.git'
    assert not git('status','--porcelain'),'Commit the reviewed source before preparing publication'
    config=settings();base=remote();git('fetch','origin','main')
    build=api('pages/builds/latest');assert build['commit']==base and build['status']=='built','Production has an uncompleted deployment'
    for path in ['index.html','app-ads.txt','sitemap.xml']:
        assert digest(public(path,base))==digest(subprocess.check_output(['git','show',base+':'+path])),'Production baseline differs: '+path
    data=payloads();env=os.environ.copy();env['GIT_INDEX_FILE']=str(FOLDER/'publication.index')
    git('read-tree','--empty',env=env)
    records=[]
    for path,content in sorted(data.items()):
        blob=git('hash-object','-w','--stdin',input=content)
        records.append(f'100644 blob {blob}\t{path}\n')
    git('update-index','--index-info',input=''.join(records).encode(),env=env)
    source=git('rev-parse','HEAD');tree=git('write-tree',env=env)
    release=git('commit-tree',tree,'-p',base,input=f'Publish the unified Katovia Games catalog and design revision\n\nTested source: {source}\nExact dist tree; 23 games with bilingual pages and original covers.\n'.encode())
    rollback=git('commit-tree',git('rev-parse',base+'^{tree}'),'-p',release,input=b'Restore previous Katovia production tree if publication verification fails\n')
    git('update-ref','refs/heads/codex/katovia-games-redesign-release',release)
    git('update-ref','refs/heads/codex/katovia-games-redesign-rollback',rollback)
    plan={'base':base,'source':source,'release':release,'rollback':rollback,'settings':config,'hashes':{p:digest(c) for p,c in data.items()},'status':'prepared'}
    save(plan)
    print(json.dumps({'status':'prepared','release':release,'files':len(data),'diff':git('diff','--shortstat',base,release)}))
elif mode=='publish':
    plan=json.loads(PLAN.read_text());assert plan['status']=='prepared'
    assert settings()==plan['settings'] and remote()==plan['base'],'Production changed since preparation'
    assert {p:digest(c) for p,c in payloads().items()}==plan['hashes'],'Build changed since preparation'
    subprocess.run(['git','push','origin',plan['release']+':refs/heads/main'],check=True)
    plan['status']='pushed';save(plan);print(json.dumps({'status':'pushed','release':plan['release']}))
elif mode=='status':
    plan=json.loads(PLAN.read_text());build=api('pages/builds/latest')
    print(json.dumps({'status':build['status'],'commit':build['commit'],'expected':plan['release'],'updated_at':build.get('updated_at')}))
elif mode=='verify':
    plan=json.loads(PLAN.read_text());assert remote()==plan['release']
    build=api('pages/builds/latest');assert build['commit']==plan['release'] and build['status']=='built','Pages build has not completed'
    def check(item):
        path,expected=item
        if path in ['.nojekyll','CNAME']:return
        assert digest(public(path,plan['release']))==expected,'Served bytes differ: '+path
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:list(pool.map(check,plan['hashes'].items()))
    retired=['lab/','tools/','laboratuvar/qr-kod-olusturucu.html','mysteries/','tr/mysteries/','p/','v2/','play/port-404-8/','game-builds/port-404-8/1.3-rc1/','robot-rig/','robot-rig.zip']
    for path in retired:
        try:public(path,plan['release'])
        except urllib.error.HTTPError as error:assert error.code==404,(path,error.code)
        else:raise AssertionError('Retired route still served: '+path)
    assert settings()==plan['settings'];plan['status']='verified';save(plan)
    print(json.dumps({'status':'verified','release':plan['release'],'files':len(plan['hashes']),'removedRoutes':len(retired),'url':BASE_URL+'play/'}))
elif mode=='rollback':
    plan=json.loads(PLAN.read_text());assert remote()==plan['release'],'Another release is now current; do not overwrite it'
    subprocess.run(['git','push','origin',plan['rollback']+':refs/heads/main'],check=True)
    plan['status']='rolled_back';save(plan);print('Restored previous production tree using a forward commit.')
else:raise ValueError('Unknown release step')
