from pathlib import Path
import json,random,math,hashlib
root=Path(__file__).resolve().parent.parent
out=root/'src/covers';out.mkdir(parents=True,exist_ok=True)
games=json.loads((root/'src/catalog/library.json').read_text(encoding='utf-8'))

def path(d,stroke='#cdfc7b',width=4,fill='none',extra=''):return f'<path d="{d}" stroke="{stroke}" stroke-width="{width}" fill="{fill}" {extra}/>'
def circle(x,y,r,color,extra=''):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{color}" {extra}/>'
def rect(x,y,w,h,c,rx=0,extra=''):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{c}" {extra}/>'
def fish(x,y,size,c,angle=0):return f'<g transform="translate({x} {y}) rotate({angle}) scale({size})"><path d="M-58 0Q-14-31 48 0Q-14 31-58 0L-84-24V24Z" fill="{c}"/><path d="M-20-12Q-1-6 6 2L-15 14" fill="#ffffff55"/>{circle(28,-3,3,"#0b1921")}</g>'
def scene(slug):
 r=random.Random(slug);s=''; bg=['#0d1c2b','#11283b'];accent='#cdfc7b'
 if slug in ['koi-pond','virtual-aquarium']:
  bg=['#0a2331','#13545a'];
  for i in range(9):
   x=60+i*150;s+=path(f'M{x} 675Q{x-95} 480 {x+20} 350', '#378579',12,extra='opacity=".45"')
  for i in range(25):s+=circle(r.randrange(1200),r.randrange(675),r.randrange(2,7),'#b7ffe322')
  if slug=='koi-pond':
   for x,y,ang in [(360,315,25),(760,410,-18),(780,220,155)]:
    s+=f'<ellipse cx="{x}" cy="{y}" rx="145" ry="56" fill="none" stroke="#8be0ca33" stroke-width="3"/>'+fish(x,y,1.35,'#ffefd7',ang)+circle(x-5,y,17,'#ee9c73aa')
  else:
   for i in range(12):s+=fish(r.randrange(180,1050),r.randrange(160,540),r.uniform(.45,1.25),r.choice(['#ffce78','#80e8ce','#f4a8ca','#8abcf0']),r.choice([-10,10,180]))
 elif slug=='particle-universe':
  bg=['#07182c','#163243'];
  for radius in [90,165,245]:s+=f'<ellipse cx="600" cy="337" rx="{radius*1.5}" ry="{radius*.65}" fill="none" stroke="#7de0db44" stroke-width="2" transform="rotate(-23 600 337)"/>'
  for i in range(210):
   a=r.uniform(0,math.tau);rad=r.uniform(15,360);s+=circle(round(600+math.cos(a)*rad*1.5),round(337+math.sin(a)*rad*.65),r.uniform(1,4),r.choice(['#b7ffee','#78aee9','#d5c7ff']),extra='opacity=".8"')
  s+=circle(600,337,32,'#baffe4',extra='filter="url(#glow)"')
 elif slug=='pixel-piano':
  bg=['#15182b','#282c4b'];colors=['#8ce7c3','#a9c5ff','#d2aeff','#f2b5d0','#ffd38f','#a5e4ce','#aacbff','#d9b5f2'];
  for i,c in enumerate(colors):
   x=140+i*118;s+=rect(x,220,105,290,c,12)+rect(x+10,235,85,240,'#ffffff22',8)
   if i not in [2,6]:s+=rect(x+75,220,54,158,'#101421',6)
   s+=rect(x,535-r.randrange(30,120),105,r.randrange(4,10),c,3,extra='opacity=".3"')
 elif slug=='approve-or-deny':
  bg=['#1c2630','#293b38'];s+=rect(110,130,980,470,'#0a131b55',28)
  s+='<g transform="rotate(-8 500 330)">'+rect(270,120,430,440,'#e9e6d5',12)+rect(310,170,106,112,'#657b72',5)
  for y,w in [(185,190),(220,165),(260,140),(330,310),(370,310),(410,245)]:s+=rect(445 if y<300 else 310,y,w,13,'#859087',3)
  s+='</g><g transform="rotate(12 800 430)">'+rect(680,350,340,100,'#89d98a',8)+path('M720 402l30 26 54-64','#15372a',12)+rect(835,385,140,20,'#15372a',3)+'</g>'
 elif slug=='how-fast-can-you-type':
  bg=['#0e1824','#263854'];s+=rect(170,90,860,210,'#111a2c',18)
  s+='<text x="215" y="190" fill="#d9edfb" font-size="60" font-family="monospace" font-weight="700">HOW FAST CAN</text><text x="215" y="260" fill="#cdfc7b" font-size="60" font-family="monospace" font-weight="700">YOU TYPE?</text>'
  for row,n in enumerate([11,10,9]):
   for col in range(n):s+=rect(170+col*79+row*28,345+row*74,65,58,'#2e4058' if col%4 else '#cdfc7b',9)+rect(185+col*79+row*28,360+row*74,10,10,'#a7bad0' if col%4 else '#142000',2)
  s+=rect(420,575,360,28,'#536e90',7)
 elif slug=='i-was-born-to-be-great':
  bg=['#1f203d','#5b2c43'];s+=circle(845,260,130,'#ed9678',extra='opacity=".8"')
  for i in range(17):
   x=i*80;h=r.randrange(120,380);s+=rect(x,675-h,72,h,'#141a2e')
   for y in range(675-h+20,660,35):s+=rect(x+15,y,10,13,'#b0dff966',2)+rect(x+45,y,10,13,'#f6ac9a55',2)
  s+=path('M0 510L1200 455L1200 675H0Z',fill='#0a121e',stroke='none')
  s+=circle(530,330,26,'#080f1a')+path('M530 360l50 65-65 62-75 12M575 424l90 44 44 56M550 386l-66 36-72-20M561 386l77-12 40-46','#080f1a',24,extra='stroke-linecap="round"')
 elif slug=='night-shift-0300':
  bg=['#0b1418','#1b2524'];
  for i in range(4):
   x=95+(i%2)*520;y=90+(i//2)*255;s+=rect(x,y,490,230,'#45665d',9)+rect(x+12,y+12,466,206,'#152824',5)
   s+=path(f'M{x+70} {y+205}L{x+180} {y+40}H{x+310}L{x+430} {y+205}M{x+180} {y+40}V{y+205}M{x+310} {y+40}V{y+205}', '#749483',3)
   for sy in range(y+20,y+220,8):s+=path(f'M{x+15} {sy}H{x+470}', '#b5e2c214',1)
  s+=circle(895,380,16,'#f27f78',extra='filter="url(#glow)"')+path('M887 403l-20 52h55l-18-52',fill='#091916',stroke='none')
 elif slug=='sorting-error':
  bg=['#122438','#224b59'];s+=path('M80 495L1120 375V535L80 655Z',fill='#101e2c',stroke='#466675',width=6)
  for i,c in enumerate(['#efb47b','#9bd8b1','#aab9ed','#f18f88','#e6ce80']):
   x=130+i*190;y=380-i*20;s+=rect(x,y,140,125,c,12)+rect(x+58,y,24,125,'#ffffff40')+rect(x+38,y+32,64,42,'#f8f1df',4)
  s+=path('M170 190H990M940 145l50 45-50 45','#cdfc7b',12,extra='stroke-linecap="round" stroke-linejoin="round"')
 elif slug=='the-liquor-ledger':
  bg=['#2b2029','#4b3831'];s+=rect(90,490,1020,85,'#73513a',10)+rect(140,130,920,22,'#8b7255',5)
  for i,col in enumerate(['#8ed6a0','#e6bc6d','#c59cdd','#95c5dd']):
   x=190+i*225;s+=rect(x+25,245,100,230,col,15)+rect(x+52,195,45,75,col,8)+rect(x+50,180,50,22,'#d9bc8c',4)+rect(x+42,330,66,75,'#ede6cd',4)
  s+=path('M545 300h165l-28 140h-110Z',fill='#f3b07b88',stroke='#f5d3b5',width=4)+path('M627 440v60m-50 0h100','#f5d3b5',5)
 elif slug=='zen-garden':
  bg=['#304332','#a5a47c'];s+=rect(110,80,980,520,'#66513d',35)+rect(133,103,934,474,'#d0bc95',20)
  for y in range(120,570,14):s+=path(f'M145 {y}Q{500} {y+45} 1050 {y-10}', '#9c805855',2)
  for x,y,rx,ry in [(460,320,112,80),(700,375,85,55),(790,240,62,46)]:
   for i in range(4):s+=f'<ellipse cx="{x}" cy="{y}" rx="{rx+22+i*14}" ry="{ry+14+i*10}" fill="none" stroke="#95784d66" stroke-width="2"/>'
   s+=f'<ellipse cx="{x}" cy="{y+12}" rx="{rx}" ry="{ry}" fill="#8b765c55"/><ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="url(#stone)"/>'
 elif slug=='liquid-colors':
  bg=['#080d19','#10172b'];
  for d,c in [('M80 390C210 20 510 670 650 190S1100 240 1120 370','#9c68ff'),('M70 470C390 530 370 50 670 420S1000 130 1150 230','#49d9cd'),('M140 260C310 90 420 490 630 350S950 590 1080 340','#ea55bd')]:s+=path(d,c,62,extra='stroke-linecap="round" filter="url(#soft)" opacity=".85"')
 elif slug=='rainy-window':
  bg=['#132336','#294351'];
  for i in range(18):
   x=i*78;y=r.randrange(180,450);s+=rect(x,y,64,675-y,'#284a66')
   for wy in range(y+15,650,35):s+=rect(x+14,wy,11,17,'#e8bf7966',2)
  s+='<g filter="url(#soft)">'+circle(820,240,90,'#e9c58144')+circle(220,380,85,'#62e3db22')+'</g>'
  for i in range(70):
   x=r.randrange(50,1150);y=r.randrange(50,625);s+=f'<ellipse cx="{x}" cy="{y}" rx="{r.randrange(3,9)}" ry="{r.randrange(10,35)}" fill="#c9eef83b" stroke="#c8e5ef66"/>'
  s+=path('M600 0V675M0 480H1200','#142d3c',16)
 elif slug=='sand-box':
  bg=['#102432','#223c42'];
  for x in range(40):
   for y in range(22):
    h=14+math.sin(x/5)*3
    if y>h:c='#c7aa70'
    elif x>23 and y>10:c='#5ab5df'
    elif 8<x<13 and 4<y<13:c='#e6c27d'
    elif y==round(h):c='#89bc73'
    else:continue
    s+=rect(x*30,y*30,29,29,c)
  for i in range(25):s+=rect(r.randrange(15,24)*30,r.randrange(10,19)*30,28,28,r.choice(['#fca65f','#ef734d','#f5ce7d']))
 elif slug=='star-maker':
  bg=['#0a1432','#302248'];points=[(220,350),(375,180),(555,275),(705,180),(880,330),(750,495),(535,430),(375,180)]
  s+=path('M'+'L'.join(f'{x} {y}' for x,y in points),'#9dd5f5',3,extra='opacity=".7"')
  for x,y in points:s+=circle(x,y,18,'#bfeaff66',extra='filter="url(#glow)"')+circle(x,y,6,'#eaf9ff')
  for i in range(95):s+=circle(r.randrange(1200),r.randrange(675),r.uniform(1,2.5),'#b6cee6')
 elif slug=='bubble-pop':
  bg=['#0d2340','#294354'];
  for i in range(20):
   x=r.randrange(70,1130);y=r.randrange(65,625);rad=r.randrange(26,85);col=r.choice(['#b3a7ef','#a4dfd5','#ebc58d','#b9d7ed'])
   s+=circle(x,y,rad,col,extra='opacity=".14"')+f'<circle cx="{x}" cy="{y}" r="{rad}" fill="url(#bubble)" stroke="{col}" stroke-width="3"/>'+path(f'M{x-rad*.7} {y-rad*.15}Q{x-rad*.55} {y-rad*.7} {x-rad*.08} {y-rad*.75}', '#f3ffff99',4,extra='stroke-linecap="round"')
 elif slug=='virtual-lava-lamp':
  bg=['#181a34','#433254'];s+=path('M490 85H710L805 520H395Z',fill='#a9b0ef22',stroke='#a9b0ef66',width=5)
  for x,y,rx,ry,col in [(565,440,88,55,'#ea9c76'),(665,320,57,87,'#d786e8'),(565,190,43,55,'#a7c4fc'),(667,470,60,40,'#e6bca0')]:s+=f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{col}" filter="url(#soft)"/><ellipse cx="{x}" cy="{y}" rx="{rx*.8}" ry="{ry*.8}" fill="{col}"/>'
  s+=path('M395 520H805L710 600H490Z',fill='#66758b',stroke='none')+rect(490,65,220,45,'#8a95a5',15)
 elif slug=='snow-globe':
  bg=['#17293d','#3d5773'];s+=circle(600,315,225,'#aecfe733',extra='stroke="#cdeaffaa" stroke-width="5"')+path('M398 405Q600 338 801 405Q810 555 600 540Q390 555 398 405',fill='#deedf5',stroke='none')
  for x,y,scale in [(515,370,1),(650,360,.8),(720,410,.65)]:s+=f'<g transform="translate({x} {y}) scale({scale})">'+path('M0-130L-62 0H62Z',fill='#446f75',stroke='none')+rect(-7,0,14,40,'#a8927b')+'</g>'
  for i in range(95):
   x=r.randrange(380,820);y=r.randrange(100,505)
   if (x-600)**2+(y-315)**2<205**2:s+=circle(x,y,r.randrange(2,5),'#f4fcff')
  s+=rect(380,520,440,75,'#52667e',22)+path('M420 555H780','#aabfd2',4)
 elif slug=='firefly-garden':
  bg=['#0b1e2d','#183e3b'];s+=circle(930,135,50,'#daecc6',extra='opacity=".8"')
  for i in range(33):
   x=r.randrange(1200);h=r.randrange(70,270);s+=path(f'M{x} 675Q{x-50} {650-h} {x+12} {675-h}','#5b8a71',4)
   for ang in [0,60,120]:s+=f'<ellipse cx="{x+12}" cy="{675-h}" rx="19" ry="7" fill="#aec4ab99" transform="rotate({ang} {x+12} {675-h})"/>'
  for i in range(55):
   x=r.randrange(100,1100);y=r.randrange(110,590);s+=circle(x,y,9,'#d7ef8e88',extra='filter="url(#glow)"')+circle(x,y,2,'#f2f9b2')
 elif slug=='stop-at-five':
  bg=['#192921','#233e37'];s+=circle(600,337,225,'#0f211c',extra='stroke="#567450" stroke-width="7"')+path('M600 112A225 225 0 1 1 375 337','#cdfc7b',12,extra='stroke-linecap="round"')
  s+='<text x="600" y="380" text-anchor="middle" font-size="135" fill="#e8ffd6" font-weight="700" font-family="monospace">5.00</text>'+rect(510,60,180,26,'#7da271',9)
 elif slug=='memory-grid':
  bg=['#152538','#314753'];
  for y in range(4):
   for x in range(5):s+=rect(260+x*140,90+y*132,115,108,'#cdfc7b' if (x,y) in [(0,1),(1,3),(2,0),(3,2),(4,1)] else '#486275',15)
 elif slug in ['reaction','reaction-challenge']:
  bg=['#112b2b','#314b40'];
  if slug=='reaction':
   for rad in [240,180,120]:s+=circle(600,337,rad,'none',extra=f'stroke="#cdfc7b" stroke-width="{3 if rad>120 else 7}" opacity="{.25 if rad>120 else .7}"')
   s+=path('M640 150L470 360H580L545 530L735 295H625Z',fill='#cdfc7b',stroke='none')
  else:
   s+=circle(350,337,165,'#cdfc7b22',extra='stroke="#cdfc7b" stroke-width="6"')+circle(850,337,165,'#84d2f322',extra='stroke="#84d2f3" stroke-width="6"')
   s+=path('M365 220L275 360H345L325 455L435 305H365Z',fill='#cdfc7b',stroke='none')+path('M865 220L775 360H845L825 455L935 305H865Z',fill='#84d2f3',stroke='none')
   s+='<text x="600" y="365" text-anchor="middle" font-size="62" fill="#ecf7ec" font-family="system-ui" font-weight="700">VS</text>'
 else:raise ValueError(slug)
 return bg,s
manifest=[]
for game in games:
 bg,art=scene(game['id']);svg=f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="{bg[0]}"/><stop offset="1" stop-color="{bg[1]}"/></linearGradient><radialGradient id="bubble"><stop stop-color="#ffffff00"/><stop offset=".7" stop-color="#ffffff05"/><stop offset="1" stop-color="#ffffff55"/></radialGradient><radialGradient id="stone" cx=".3" cy=".2"><stop stop-color="#b3b5a5"/><stop offset="1" stop-color="#4b5a50"/></radialGradient><filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="10"/></filter><filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="13"/></filter><radialGradient id="vignette"><stop offset=".45" stop-color="#00000000"/><stop offset="1" stop-color="#050b1644"/></radialGradient></defs><path fill="url(#bg)" d="M0 0H1200V675H0Z"/>{art}<path fill="url(#vignette)" d="M0 0H1200V675H0Z"/><g transform="translate(1090 45) scale(2)" opacity=".7"><path d="M4 3v18M8 12l11-9M8 12l11 9" stroke="#e6f3d9" stroke-width="3.5" fill="none"/></g></svg>'''
 (out/(game['id']+'.svg')).write_text(svg,encoding='utf-8');manifest.append({'id':game['id'],'source':f'src/covers/{game["id"]}.svg','sourceSha256':hashlib.sha256(svg.encode()).hexdigest(),'origin':'Original SVG artwork authored in code for Katovia Games. No third-party images, fonts or external assets.'})
brand='''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><defs><radialGradient id="g"><stop stop-color="#334735"/><stop offset="1" stop-color="#0c0e10"/></radialGradient></defs><rect width="1200" height="675" fill="url(#g)"/><g transform="translate(120 230) scale(5)"><path d="M4 3v18M8 12l11-9M8 12l11 9" stroke="#cdfc7b" stroke-width="3.5" fill="none"/></g><text x="295" y="325" font-family="system-ui" font-size="69" font-weight="850" fill="#f0f2ec">KATOVIA <tspan fill="#cdfc7b">GAMES</tspan></text><text x="300" y="390" font-family="system-ui" font-size="31" fill="#bdc8c3">Simple Games. Beautiful Experiences.</text><path d="M300 435H1050" stroke="#576452"/><text x="300" y="488" font-family="system-ui" font-size="25" fill="#b5c1bb">No download. Just play.</text></svg>'''
(out/'katovia-games.svg').write_text(brand)
(root/'docs/cover-provenance.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('Created',len(manifest),'original cover artworks and a brand sharing image')
