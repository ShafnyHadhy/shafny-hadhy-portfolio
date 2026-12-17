import { test } from '@playwright/test'
import { gzipSync } from 'node:zlib'

for (const [index,path] of ['/', '/', '/projects/job-board','/projects/carebridge','/projects/cocosmart','/projects','/lab','/lab/api-explorer','/lab/caching-simulator'].entries()) {
  test('measure '+path+' '+index, async ({page})=>{
    await page.setViewportSize({width:1440,height:900})
    const assets = new Map<string,Promise<number>>()
    page.on('response', r=>{
      if(r.ok() && /\.(js|css)($|\?)/.test(r.url())) assets.set(r.url(),r.body().then(b=>gzipSync(b).length))
    })
    await page.addInitScript(()=>{
      let start=-Infinity, last=-Infinity, sum=0, cls=0
      new PerformanceObserver(list=>{
        for(const entry of list.getEntries()){
          if(!('hadRecentInput' in entry) || entry.hadRecentInput) continue
          const t=entry.startTime
          if(t-last>=1000 || t-start>=5000){start=t;sum=0}
          last=t
          if('value' in entry) sum+=Number(entry.value)
          cls=Math.max(cls,sum)
          const sources='sources' in entry && Array.isArray(entry.sources) ? entry.sources.map(s=>s.node?.className):[]
          console.log('CLS',cls,t,document.fonts.status,JSON.stringify(sources))
        }
      }).observe({type:'layout-shift',buffered:true})
      document.fonts.addEventListener('loadingdone',()=>console.log('fonts',performance.now()))
    })
    page.on('console',m=>{if(/^(CLS|fonts)/.test(m.text())) console.log(m.text())})
    await page.goto(path)
    await page.evaluate(()=>document.fonts.ready)
    await page.waitForTimeout(2200)
    for(const ext of ['.js','.css']){
      const sizes=await Promise.all([...assets].filter(([key])=>key.includes(ext)).map(([,size])=>size))
      console.log(path,ext,sizes.reduce((a,b)=>a+b,0))
    }
  })
}
