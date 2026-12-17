import { test, expect, type Page } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import { api, cache, lab } from '../../src/content/lab'

const dir='review/sprint-06.1'
const desktop={width:1440,height:950}
const mobile={width:390,height:844}
async function visit(page:Page,path:string){
  await page.goto(path)
  await expect(page.locator('.theme-toggle')).toBeEnabled()
  await page.evaluate(()=>document.fonts.ready)
  if(path.startsWith('/lab') && (page.viewportSize()?.width??0)>960){
    await expect.poll(()=>page.locator('#destinations').evaluate(el=>{
      const current=el.querySelector<HTMLElement>('[aria-current]')
      const matrix=new DOMMatrixReadOnly(getComputedStyle(el,'::after').transform)
      return current && Math.abs(matrix.e-current.offsetLeft)<1
    })).toBe(true)
  }
  await page.waitForTimeout(650)
}
const act=(page:Page,name='Send request')=>page.getByRole('button',{name,exact:true}).click()
async function shot(page:Page,file:string){
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
  await page.waitForTimeout(2500)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
  await page.screenshot({path:dir+'/'+file+'.png',fullPage:true})
}

for(const colorScheme of ['light','dark'] as const){
  test('screens '+colorScheme,async ({page})=>{
    await mkdir(dir,{recursive:true})
    await page.emulateMedia({colorScheme})
    for(const viewport of [desktop,mobile]){
      await page.setViewportSize(viewport)
      for(const [name,path] of [['landing',lab.path],['api',api.path],['cache',cache.path]]){
        await visit(page,path)
        await expect(page.locator('html')).toHaveCSS('color-scheme',colorScheme)
        if(name!=='landing') await act(page)
        await shot(page,name+'-'+viewport.width+'-'+colorScheme)
      }
    }
    await page.setViewportSize(desktop)
    await visit(page,'/#lab')
    await page.locator('#lab').scrollIntoViewIfNeeded()
    await page.waitForTimeout(800)
    await page.locator('#lab').screenshot({path:dir+'/home-'+colorScheme+'.png'})
  })
}
test('event states',async ({page})=>{
  await mkdir(dir,{recursive:true})
  await page.setViewportSize(desktop)
  await visit(page,api.path)
  for(const [name,code] of [['Apply for a job','201'],['Missing token','401'],['Invalid body','400']]){
    await page.getByLabel('Scenario').selectOption({label:name})
    await act(page)
    await expect(page.locator('.result')).toContainText(code)
    await shot(page,'response-'+code)
  }
  await visit(page,cache.path)
  await act(page)
  await page.getByLabel('Time step').fill('15')
  await act(page,'Advance time')
  await shot(page,'ttl')
  await act(page,'Reset')
  for(const [action,state] of [['Send request','miss'],['Send request','hit'],['Advance time','expired'],['Send request','refill'],['Update database','stale'],['Invalidate key','invalidated']]){
    await act(page,action)
    await shot(page,state)
  }
})
for(const scene of ['landing','success','failure','miss-hit','expiration','invalidation','mobile','reduced']){
  test('video '+scene,async ({browser,baseURL},info)=>{
    await mkdir(dir,{recursive:true})
    const viewport=scene==='mobile'?mobile:['success','failure'].includes(scene)?{...desktop,height:1280}:{...desktop,height:1200}
    const context=await browser.newContext({baseURL,viewport,hasTouch:scene==='mobile',
      colorScheme:['failure','expiration','mobile'].includes(scene)?'dark':'light',
      reducedMotion:scene==='reduced'?'reduce':'no-preference',recordVideo:{dir:info.outputDir,size:viewport}})
    const page=await context.newPage()
    const video=page.video()
    if(!video) throw Error('Recording unavailable')
    const pause=()=>page.waitForTimeout(2600)
    const step=async (name?:string)=>{await act(page,name);await pause()}
    try {
      if(scene==='landing'){
        await visit(page,lab.path)
        for(const preview of await page.locator('.choice:nth-child(2) label').all()){
          await preview.evaluate(el=>el.scrollIntoView({block:'center'}))
          await pause()
          await preview.click()
          await pause()
        }
      }else if(scene==='success'||scene==='failure'||scene==='mobile'){
        await visit(page,api.path)
        await pause()
        await page.getByLabel('Scenario').selectOption({label:scene==='failure'?'Wrong role':'Apply for a job'})
        if(scene!=='mobile') await page.locator('.console-grid').evaluate(el=>el.scrollIntoView({block:'center'}))
        await pause()
        await step()
        await page.locator('.output').evaluate(el=>el.scrollIntoView({block:'center'}))
        await pause()
        if(scene==='mobile'){
          await page.locator('.payload').evaluate(el=>el.scrollIntoView({block:'center'}))
          await pause()
          await page.locator('.bench-foot a').last().tap()
          await pause()
          await step()
          await page.locator('.network').evaluate(el=>el.scrollIntoView({block:'center'}))
          await pause()
        }
      }else{
        await visit(page,cache.path)
        await pause()
        await step()
        if(scene==='expiration') await step('Advance time')
        if(scene==='invalidation'){
          await step('Update database')
          await step()
          await step('Invalidate key')
        }
        await step()
        await page.locator('.counters').evaluate(el=>el.scrollIntoView({block:'center'}))
        await pause()
      }
    } finally {await context.close()}
    await video.saveAs(dir+'/'+scene+'.webm')
  })
}
