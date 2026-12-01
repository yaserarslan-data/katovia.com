import { chromium } from '@playwright/test';
import { readdir,readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL||'chrome',headless:true});
try {
 const page=await browser.newPage({viewport:{width:1200,height:675},deviceScaleFactor:1});
 for(const file of (await readdir('src/covers')).filter(file=>file.endsWith('.svg'))){
  const svg=await readFile(resolve('src/covers',file),'utf8');
  await page.setContent(`<html><head><style>*{box-sizing:border-box}html,body{margin:0;width:1200px;height:675px;overflow:hidden}svg{display:block}</style></head><body>${svg}</body></html>`);
  await page.screenshot({path:resolve('src/covers',file.replace('.svg','-share.png'))});
 }
}finally{await browser.close();}
