import {expect} from '@playwright/test'
import {test} from './fixture'

test('Lab marker follows direct loads, theme, links and history',async({page})=>{
  await page.setViewportSize({width:1440,height:900})
  const aligned=()=>expect.poll(()=>page.locator('#destinations').evaluate(el=>{
    const active=el.querySelector<HTMLElement>('[aria-current]')
    const style=getComputedStyle(el,'::after')
    const matrix=new DOMMatrixReadOnly(style.transform)
    return active?.textContent==='Lab' && style.opacity==='1' &&
      Math.abs(matrix.e-active.offsetLeft)<1 && Math.abs(matrix.a-active.offsetWidth)<1
  })).toBe(true)
  for(const path of ['/lab/api-explorer','/lab/caching-simulator','/lab']){
    await page.goto(path)
    await aligned()
    await page.locator('.theme-toggle').click()
    await aligned()
  }
  await page.getByRole('link',{name:'Open API Explorer'}).click()
  await expect(page).toHaveURL(/api-explorer$/)
  await aligned()
  await page.goBack()
  await aligned()
  await page.goForward()
  await aligned()
})

test('keyboard comparisons use the real response and storage paths',async({page})=>{
  await page.goto('/lab')
  const samples=page.locator('.sample:visible')
  await expect(samples.first()).toContainText('201')
  await page.getByRole('radio',{name:'Authenticated'}).focus()
  await page.keyboard.press('ArrowRight')
  await expect(samples.first()).toContainText('401')
  await expect(samples.first()).not.toContainText('Write')
  await expect(samples.nth(1)).toContainText('1 database read')
  await page.getByRole('radio',{name:'Cold cache'}).focus()
  await page.keyboard.press('ArrowRight')
  await expect(samples.nth(1)).toContainText('0 database reads')
  await expect(samples.nth(1).locator('[data-to=PostgreSQL]')).toHaveAttribute('data-used','false')
})

test('execution path mirrors the trace through early returns and resets',async({page})=>{
  await page.goto('/lab/api-explorer')
  const send=page.getByRole('button',{name:'Send request'})
  for(const method of ['POST','PATCH','GET']){
    await page.getByLabel('Method').selectOption(method)
    await expect(page.getByLabel('Endpoint').locator('option')).toHaveText(
      method==='GET'?['/api/jobs','/api/jobs/:id']:method==='POST'?['/api/applications/:jobId']:['/api/jobs/:id'])
  }
  for(const [name,status] of [['Missing token','401'],['Wrong role','403'],['Invalid body','400'],['Missing job','404'],['Apply for a job','201']]){
    await page.getByLabel('Scenario').selectOption({label:name})
    await send.click()
    const steps=await page.locator('.flight strong').allTextContents()
    await expect(page.locator('.route-map strong')).toHaveText(steps.map(s=>s.replace('Stopped · ','')))
    if(status!=='201'){
      await expect(page.locator('.route-map li[data-state=Failed] + li:last-child')).toContainText('Error response · '+status)
      await expect(page.locator('.route-map p')).toContainText('Write')
    }else await expect(page.locator('.route-map li:last-child')).toContainText('Completed · 201')
  }
  await send.click()
  await expect(page.locator('.route-map')).toContainText('409')
  await page.getByRole('button',{name:'Reset'}).click()
  await expect(page.locator('.route-map')).toHaveCount(0)
  await page.emulateMedia({reducedMotion:'reduce'})
  await send.click()
  expect(await page.locator('.route-map').evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0)
})

test('only application lanes run, hits bypass storage and TTL belongs to the entry',async({page})=>{
  await page.goto('/lab/caching-simulator')
  const act=(name='Send request')=>page.getByRole('button',{name,exact:true}).click()
  const ttl=page.getByRole('progressbar')
  await act()
  await expect(page.locator('.network circle')).toHaveCount(7)
  const checkTone=async(label:string,token:string)=>{
    const status=page.locator('[data-tone="'+label+'"]').last()
    const color=await status.evaluate((el,name)=>{
      const probe=document.createElement('span')
      probe.style.color='var('+name+')'
      el.appendChild(probe)
      const value=getComputedStyle(probe).color
      probe.remove()
      return value
    },token)
    await expect(status).toHaveCSS('color',color)
  }
  await checkTone('Fresh','--success')
  await checkTone('Miss','--warning')
  await expect(page.locator('.network [data-from]:not([data-from=Application]):not([data-to=Application])')).toHaveCount(0)
  await page.getByLabel('New TTL').fill('60')
  await act()
  await expect(page.locator('.network circle')).toHaveCount(4)
  await expect(page.locator('.network [data-from=PostgreSQL]')).toHaveAttribute('data-used','false')
  await expect(page.locator('.counters div').filter({hasText:'DB reads'}).locator('dd')).toHaveText('1')
  await page.getByLabel('Time step').fill('10')
  await act('Advance time')
  await expect(ttl).toHaveAttribute('max','30')
  await expect(ttl).toHaveAttribute('value','20')
  await act('Invalidate key')
  await checkTone('Invalidated','--error')
  await expect(ttl).toHaveAttribute('value','0')
  await act()
  await expect(ttl).toHaveAttribute('max','60')
  await act('Reset')
  await expect(page.locator('.network circle')).toHaveCount(0)
  await expect(ttl).toHaveAttribute('value','0')
})
