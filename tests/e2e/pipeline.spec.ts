import { expect } from '@playwright/test'
import { test } from './fixture'

test('a newer commit blocks deployment after successful CI', async ({ page }) => {
  await page.goto('/lab')
  await page.getByRole('link', { name: 'Open CI/CD Pipeline Simulator' }).click()
  await page.getByLabel('Job Board API · Scenario').selectOption({ label: 'Newer commit' })
  const step = page.getByRole('button', { name: 'Step', exact: true })
  for (let i = 0; i < 3; i++) await step.click()
  await expect(page.locator('.pipe-note')).toContainText('Pin commit · Failed')
  await expect(page.locator('.pipe-note')).toContainText('Oracle Cloud stays on 51bd920')
  await expect(step).toBeDisabled()
  await page.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(step).toBeEnabled()
})

const path = '/lab/pipeline-simulator'
for (const colorScheme of ['light', 'dark'] as const) {
  test('pipeline preview indicators in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/lab')
    const group = page.getByRole('group', { name: 'Pipeline simulation' })
    const sample = group.locator('.sample:visible')
    for (const width of [1440, 320]) {
      await page.setViewportSize({ width, height: 900 })
      for (const blocked of [false, true]) {
        await group.locator('label').filter({ hasText: blocked ? 'Newer commit' : 'Push to main' }).click()
        await expect(sample).not.toContainText('?')
        await expect(sample.locator('li svg[aria-hidden=true]')).toHaveCount(6)
        await expect(sample.locator('li .sr-only')).toHaveText(blocked
          ? ['Passed', 'Passed', 'Failed', 'Skipped', 'Skipped', 'Skipped']
          : Array(6).fill('Passed'))
        await expect(sample.locator('.release-result span')).toHaveText(blocked
          ? ['main c63def4', 'OCI 51bd920'] : ['main a72e8f1', 'OCI a72e8f1'])
        expect(await sample.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
      }
    }
  })
}

test('compare release decisions without leaving the Lab', async ({page}) => {
  await page.goto('/lab')
  const group = page.getByRole('group', {name:'Pipeline simulation'})
  await expect(group.locator('.sample:visible')).toContainText('Deployed')
  await group.getByRole('radio', {name:'Push to main'}).press('ArrowRight')
  await expect(group.locator('.sample:visible')).toContainText('Stopped')
  await expect(group.locator('.sample:visible')).toContainText('51bd920')
})

test('control the local clock, inspect, replay and leave mid-run', async ({page}) => {
  await page.clock.install()
  await page.goto(path)
  const action = page.locator('.pipe-run')
  await expect(action).toBeVisible()
  await page.clock.pauseAt(new Date(Date.now()+3000))
  const requests:string[]=[]
  page.on('request', r=>requests.push(r.url()))
  const status=page.locator('.pipe [role=status]')
  await action.press('Enter')
  await action.press('Space')
  await page.clock.runFor(2000)
  await expect(status).toContainText('Paused')
  await expect(action).toHaveText('Resume')
  await action.press('Enter')
  await page.clock.runFor(1100)
  await expect(status).toContainText('Validate')
  await page.locator('#pipe-case').selectOption('2')
  await page.clock.runFor(2000)
  await expect(status).toContainText('Ready')
  await page.locator('#pipe-case').selectOption('0')
  await action.press('Enter')
  for (const stage of ['Validate','Check event','Pin commit','Package','Connect','Deploy']) {
    await page.clock.runFor(1050)
    await expect(status.locator('h2')).toContainText(stage)
    await expect(status.locator('h2')).toContainText('Passed')
  }
  await expect(status).toContainText('Deployed')
  await page.locator('.pipe li button').nth(3).press('Enter')
  await expect(status).toContainText('Package')
  await expect(action).toHaveText('Run again')
  await action.press('Enter')
  await expect(status).toContainText('Running Validate')
  expect(requests).toEqual([])
  await page.getByRole('link',{name:'API Explorer',exact:true}).press('Enter')
  await expect(page).toHaveURL('/lab/api-explorer')
  await page.clock.runFor(3000)
  await expect(status).toHaveCount(0)
})

for(const colorScheme of ['dark','light'] as const){
  test('responsive pipeline in '+colorScheme,async({page})=>{
    await page.emulateMedia({colorScheme,reducedMotion:'reduce'})
    await page.goto(path)
    for(const width of [320,375,390,768,1024,1440,1920]){
      await page.setViewportSize({width,height:850})
      await page.locator('#pipe-case').selectOption('4')
      await page.getByRole('button',{name:'Reset',exact:true}).click()
      for(let i=0;i<5;i++) await page.getByRole('button',{name:'Step',exact:true}).click()
      await expect(page.locator('.pipe-note')).toContainText('Connect')
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
      expect(await page.locator('.pipe').evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0)
    }
  })
}
