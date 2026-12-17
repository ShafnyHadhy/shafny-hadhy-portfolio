import {test} from '@playwright/test'

for (const reducedMotion of ['reduce','no-preference'] as const) {
  test('font swap '+reducedMotion, async ({page})=>{
    await page.setViewportSize({width:1440,height:900})
    await page.emulateMedia({reducedMotion})
    await page.route('**/*.woff2*',async route=>{
      await new Promise(resolve=>setTimeout(resolve,1800))
      await route.continue()
    })
    await page.addInitScript(()=>{
      new PerformanceObserver(entries=>{
        for (const entry of entries.getEntries()) if('value' in entry) console.log('shift',entry.value)
      }).observe({type:'layout-shift',buffered:true})
    })
    page.on('console',msg=>console.log(msg.text()))
    await page.goto('/',{waitUntil:'domcontentloaded'})
    const sizes=()=>page.locator('.identity,.identity h1,.identity .line-mask,.identity > p,.availability,.explorer').evaluateAll(nodes=>nodes.map(n=>[n.className,n.clientWidth,n.clientHeight,n.getBoundingClientRect().top]))
    console.log('fallback',await sizes())
    await page.evaluate(()=>document.fonts.ready)
    await page.waitForTimeout(350)
    console.log('loaded',await sizes())
  })
}
