import { test, expect } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

const directory='review/sprint-05'
const desktop={width:1440,height:900}
const phone={width:390,height:844}

for(const colorScheme of ['light','dark'] as const){
  test('capture '+colorScheme,async ({page})=>{
    await mkdir(directory,{recursive:true})
    await page.emulateMedia({colorScheme})
    for(const viewport of [desktop,phone]){
      await page.setViewportSize(viewport)
      for(const slug of ['job-board','carebridge','cocosmart','']){
        await page.goto('/projects'+(slug?'/'+slug:''))
        await expect(page.locator('html')).toHaveCSS('color-scheme',colorScheme)
        await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(img=>!img.closest('details:not([open])')).map(img=>{img.loading='eager';return img.decode()}))})
        await page.waitForTimeout(1100)
        await page.screenshot({fullPage:true,path:directory+'/'+(slug||'archive')+'-'+viewport.width+'-'+colorScheme+'.png'})
      }
    }
  })
}

for(const scene of ['architecture','request','pipeline','mobile']){
  test('record '+scene,async ({browser,baseURL},info)=>{
    await mkdir(directory,{recursive:true})
    const viewport=scene==='mobile'?phone:desktop
    const context=await browser.newContext({baseURL,viewport,colorScheme:scene==='pipeline'?'dark':'light',
      hasTouch:scene==='mobile',recordVideo:{dir:info.outputDir,size:viewport}})
    const page=await context.newPage()
    const video=page.video()
    if(!video) throw Error('Video unavailable')
    try{
      await page.goto('/projects/job-board')
      await page.evaluate(()=>document.fonts.ready)
      await page.waitForTimeout(1500)
      const pause=()=>page.waitForTimeout(1550)
      const tour=async (selector:string)=>{
        for(const label of await page.locator(selector).all()){
          await label.click()
          await pause()
        }
      }
      if(scene==='architecture') await tour('.station label')
      if(scene==='mobile'){
        await page.locator('.station label').nth(3).tap()
        await pause()
        await page.evaluate(async()=>{
          const start=performance.now()
          await new Promise<void>(resolve=>{
            function move(t:number){
              scrollTo({top:(t-start)*.32,behavior:'instant'})
              if(scrollY+innerHeight>=document.documentElement.scrollHeight-1) resolve()
              else requestAnimationFrame(move)
            }
            requestAnimationFrame(move)
          })
        })
      }
      if(scene==='request'||scene==='pipeline'){
        await page.locator(scene==='request'?'.trace':'#delivery').first().evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
        await pause()
        if(scene==='pipeline') await tour('#delivery label')
        else for(const option of await page.locator('.mode > label').all()){
          await option.click()
          await tour('.route-trace:visible label')
        }
      }
    }finally{await context.close()}
    await video.saveAs(directory+'/'+scene+'.webm')
  })
}
