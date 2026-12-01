import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const base=process.argv[2]||'http://127.0.0.1:4173';
const browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL||'chrome',headless:true});
const samples=[];
try{
 for(const device of [{name:'mobile',width:390,height:844,slow:true},{name:'desktop',width:1600,height:1000,slow:false}])for(let run=0;run<3;run++){
  const context=await browser.newContext({viewport:{width:device.width,height:device.height},hasTouch:device.slow});const page=await context.newPage();
  const cdp=await context.newCDPSession(page);
  if(device.slow){await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200*1024,uploadThroughput:93*1024});}
  await page.addInitScript(()=>{window.__vitals={lcp:null,cls:0,eventDurations:[]};new PerformanceObserver(list=>{for(const entry of list.getEntries())window.__vitals.lcp=entry.startTime;}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.__vitals.cls+=entry.value;}).observe({type:'layout-shift',buffered:true});try{new PerformanceObserver(list=>{for(const entry of list.getEntries())if(entry.interactionId)window.__vitals.eventDurations.push(entry.duration);}).observe({type:'event',durationThreshold:16,buffered:true});}catch{}});
  await page.goto(base+'/',{waitUntil:'networkidle'});await page.locator('.game-cover').first().waitFor();await page.waitForTimeout(400);
  const home=await page.evaluate(()=>({lcpMs:window.__vitals.lcp,cls:window.__vitals.cls,cardTop:Math.round(document.querySelector('.game-card').getBoundingClientRect().top),cardBottom:Math.round(document.querySelector('.game-card').getBoundingClientRect().bottom),viewportHeight:innerHeight,columns:getComputedStyle(document.querySelector('.game-grid')).gridTemplateColumns.split(' ').length}));
  await page.goto(base+'/play/',{waitUntil:'networkidle'});await page.locator('[data-game-search]').pressSequentially('koi');await page.locator('[data-sort-games]').selectOption('az');await page.waitForTimeout(150);
  const interactions=await page.evaluate(()=>({maxObservedEventMs:window.__vitals.eventDurations.length?Math.max(...window.__vitals.eventDurations):null,eventTimingThresholdMs:16}));
  samples.push({device:device.name,run:run+1,simulation:device.slow?'4x CPU slowdown; 150ms RTT; 1.6Mbps down':'Local, unthrottled',...home,...interactions});await context.close();
 }
}finally{await browser.close();}
const result={checkedAt:new Date().toISOString(),base,method:'Cold browser contexts. LCP and CLS measured with PerformanceObserver. Event Timing records laboratory interactions; it is not field INP. Search Console currently has no field Core Web Vitals data.',samples};await mkdir('.cache/qa',{recursive:true});await writeFile('.cache/qa/web-vitals.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
