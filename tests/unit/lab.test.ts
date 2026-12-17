import { expect, test } from 'vitest'
import { execute, initialStore, preset } from '../../src/features/lab/api'
import { entryState, hitRate, initialCache, prepare, transition } from '../../src/features/lab/cache'

test('public collection supports filtering, strict limits and individual reads',()=>{
  const read=(i:number)=>execute(preset(i),initialStore())
  expect(read(0).json).toContain('Platform engineer')
  expect(read(1).json).not.toContain('Platform engineer')
  expect(read(1).json).toContain('React developer')
  expect(read(2).trace.map(s=>s.stage)).toEqual(['Client','Router','Database','Response'])
  expect(read(9).status).toBe(404)
  expect(execute({...preset(0),limit:'0'},initialStore()).status).toBe(400)
})

test('failed stages stop execution without mutations',()=>{
  for(const [scenario,status,failure] of [[4,400,'Validation'],[5,401,'Identity'],[6,403,'Role'],[8,403,'Ownership']] as const){
    const store=initialStore()
    const result=execute(preset(scenario),store)
    expect(result.status).toBe(status)
    expect(result.trace.at(-2)).toMatchObject({stage:failure,failed:true})
    expect(result.trace.at(-1)?.stage).toBe('Response')
    expect(result.trace.some(s=>s.stage==='Write')).toBe(false)
    expect(store).toEqual(initialStore())
  }
  for(const body of ['null','[','[]','{"x":1}']){
    expect(execute({...preset(3),body},initialStore()).status).toBe(400)
  }
  expect(execute({...preset(3),id:'3'},initialStore()).status).toBe(400)
  expect(execute({...preset(3),contentType:'text/plain'},initialStore()).trace[2].stage).toBe('Headers')
})

test('applications enforce one per seeker per job, owner edits persist until reset',()=>{
  const saved=execute(preset(3),initialStore())
  expect(saved.status).toBe(201)
  expect(saved.trace.map(s=>s.stage)).toEqual(['Client','Router','Headers','Identity','Role','Validation','Database','Business rule','Write','Response'])
  expect(execute(preset(3),saved.store).status).toBe(409)
  expect(execute({...preset(3),id:'2'},saved.store).status).toBe(201)
  const edit=execute(preset(7),saved.store)
  expect(edit.status).toBe(200)
  expect(execute(preset(2),edit.store).json).toContain('Senior engineer')
  expect(initialStore().applications).toHaveLength(0)
  expect(initialStore().jobs[0].title).toBe('Platform engineer')
})

test('cold and warm paths count only actual events',()=>{
  const first=transition(initialCache(),'read','jobs:1',10)
  expect(first.path).toEqual([
    ['Client','Application','Request'], ['Application','Redis','Lookup'], ['Redis','Application','Miss'],
    ['Application','PostgreSQL','Query'], ['PostgreSQL','Application','Record'],
    ['Application','Redis','Populate'], ['Application','Client','Response'],
  ])
  const hit=transition(first,'read','jobs:1',5)
  expect(hit.path).toEqual([
    ['Client','Application','Request'], ['Application','Redis','Lookup'],
    ['Redis','Application','Cached value'], ['Application','Client','Response'],
  ])
  expect(hit.metrics.reads).toBe(first.metrics.reads)
  expect(hit.metrics.writes).toBe(first.metrics.writes)
  expect(hit.metrics).toEqual({requests:2,hits:1,misses:1,reads:1,writes:1,invalidations:0,expirations:0})
  expect(hitRate(hit.metrics)).toBe('50%')
  expect(hit.entries['jobs:1']?.expires).toBe(10)
  expect(first.metrics.requests).toBe(1)
})

test('virtual time expires each key exactly once at its own deadline',()=>{
  const both=transition(prepare(1),'read','jobs:2',10)
  const next=transition(both,'advance','jobs:1',10)
  expect(entryState(next,'jobs:1')).toBe('Fresh')
  expect(entryState(next,'jobs:2')).toBe('Expired')
  expect(transition(next,'advance','jobs:1',20).metrics.expirations).toBe(2)
  expect(transition(next,'read','jobs:2',15).entries['jobs:2']).toMatchObject({created:10,expires:25})
  expect(()=>transition(next,'advance','jobs:1',0)).toThrow()
})

test('stale reads persist until eviction, clear preserves database and reset replaces it',()=>{
  const stale=prepare(3)
  expect(entryState(stale,'jobs:1')).toBe('Stale')
  expect(transition(stale,'read','jobs:1',30).event).toBe('Hit')
  const evicted=transition(stale,'invalidate','jobs:1',1)
  expect(entryState(evicted,'jobs:1')).toBe('Invalidated')
  expect(transition(evicted,'invalidate','jobs:1',1).metrics.invalidations).toBe(1)
  const fresh=transition(evicted,'read','jobs:1',10)
  expect(fresh.entries['jobs:1']?.value).toBe(stale.db['jobs:1'])
  const cleared=transition(fresh,'clear','jobs:2',1)
  expect(cleared.entries).toEqual({})
  expect(cleared.db).toEqual(stale.db)
  expect(prepare(0)).toEqual(initialCache())
  expect(hitRate(initialCache().metrics)).toBe('—')
})
