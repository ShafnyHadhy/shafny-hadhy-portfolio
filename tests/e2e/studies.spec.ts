import { expect, test } from '@playwright/test'
import { circuits, pipeline, requests } from '../../src/content/engineering'

for (const [slug, circuit] of Object.entries(circuits)) {
  test(slug+' architecture works without scripting', async ({browser, baseURL})=>{
    const page=await browser.newPage({baseURL,javaScriptEnabled:false,reducedMotion:'reduce'})
    try {
      const response=await page.goto('/projects/'+slug)
      expect(response?.status()).toBe(200)
      const board=page.getByRole('group',{name:circuit.title})
      const controls=board.getByRole('radio')
      await expect(controls).toHaveCount(circuit.nodes.length)
      await controls.first().focus()
      for(const [i,node] of circuit.nodes.entries()){
        if(i) await page.keyboard.press('ArrowRight')
        await expect(controls.nth(i)).toBeChecked()
        await expect(board.locator('p:visible')).toContainText(node[3])
      }
    } finally {await page.close()}
  })
}

for (const colorScheme of ['light','dark'] as const) {
  test('study controls and diagram bounds '+colorScheme, async ({page})=>{
    await page.emulateMedia({colorScheme,reducedMotion:'reduce'})
    for (const slug of Object.keys(circuits)){
      await page.goto('/projects/'+slug)
      await expect(page.locator('html')).toHaveCSS('color-scheme',colorScheme)
      for(const width of [320,390,768,1024,1440,1920]){
        await page.setViewportSize({width,height:850})
        expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
        const connected=await page.locator('.board').evaluate(board=>{
          const drawing=board.querySelector('svg')?.getBoundingClientRect()
          if(!drawing) return false
          return Array.from(board.querySelectorAll('label')).every(label=>{
            const box=label.getBoundingClientRect()
            const x=(Number(label.style.gridColumn)-.5)*drawing.width/3+drawing.x
            const y=(Number(label.style.gridRow)-.5)*drawing.height/3+drawing.y
            return Math.abs(x-box.x-box.width/2)<1 && Math.abs(y-box.y-box.height/2)<1
          })
        })
        expect(connected,slug+' at '+width).toBe(true)
        expect(await page.locator('.board label,.phase label').evaluateAll(labels=>labels.every(el=>el.clientWidth>=el.scrollWidth && el.clientHeight>=44))).toBe(true)
      }
      await expect(page.locator('.board path').first()).toHaveCSS('animation-name','none')
      if(slug!=='job-board') continue
      for (const [i,route] of requests.entries()) {
        await page.locator('.mode > label').nth(i).click()
        const flow=page.locator('.route-trace:visible')
        await expect(flow.locator('code')).toHaveText(route.endpoint)
        for (const [j,stage] of route.stages.entries()){
          await flow.locator('label').nth(j).click()
          await expect(flow.locator('p:visible')).toContainText(stage[1])
        }
      }
      const deploy=page.getByRole('group',{name:'deployment'})
      await deploy.getByRole('radio').first().focus()
      for(const [i,stage] of pipeline.entries()){
        if(i) await page.keyboard.press('ArrowDown')
        await expect(deploy.locator('p:visible')).toContainText(stage[1])
      }
    }
  })
}
