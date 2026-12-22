import { expect, test } from 'vitest'
import { candidate, newer, previous, releaseAt, simulate } from '../../src/features/lab/pipeline'

test('only a completed release updates the server', () => {
  for (let step = 0; step < 6; step++) expect(releaseAt(0, step).live).toBe(previous)
  expect(releaseAt(0, 6)).toMatchObject({ live: candidate, outcome: 'Deployed' })
})
test.each([[1,2,'Skipped'],[2,1,'Failed'],[3,3,'Failed'],[4,5,'Failed']] as const)(
  'scenario %i stops at stage %i', (id, length, status) => {
    const run = simulate(id)
    expect(run).toHaveLength(length)
    expect(run.at(-1)?.status).toBe(status)
    expect(releaseAt(id, length)).toMatchObject({ complete: true, live: previous })
  })
test('a new push changes main before the pinned commit check', () => {
  expect(releaseAt(3, 1).main).toBe(candidate)
  expect(releaseAt(3, 2).main).toBe(newer)
})

test('stages run in order and only the checked candidate can ship', () => {
  const details = simulate(0).map(r=>r.detail)
  expect(details).toHaveLength(6)
  const markers = ['npm ci','push to main','checked out','archive','Tailscale','SCP']
  markers.forEach((marker,i)=>expect(details[i]).toContain(marker))
  for (const id of [0,1,2,3,4]) {
    const log=simulate(id)
    for(let i=0;i<log.length;i++){
      expect(releaseAt(id,i)).toMatchObject({complete:false,live:previous})
      if(i<log.length-1) expect(log[i].status).toBe('Passed')
    }
    expect(releaseAt(id,0).outcome).toBe('Ready')
  }
})
