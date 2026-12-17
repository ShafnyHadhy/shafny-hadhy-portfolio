export const keys = ['jobs:1', 'jobs:2'] as const
export type Key = typeof keys[number]
export type NodeName = 'Client' | 'Application' | 'Redis' | 'PostgreSQL'
// Every transfer has the application at one end, including the cache fill.
type Peer = Exclude<NodeName,'Application'>
export type Transfer = [Peer,'Application',string] | ['Application',Peer,string]
type Entry = {value:string; created:number; expires:number}
export type Action = 'read'|'update'|'advance'|'invalidate'|'clear'
const counts = {requests:0,hits:0,misses:0,reads:0,writes:0,invalidations:0,expirations:0}
type State = {
  now:number
  entries: Partial<Record<Key,Entry>>
  removed: Partial<Record<Key,'Expired'|'Invalidated'>>
  db: Record<Key,string>
  metrics: typeof counts
  path: Transfer[]
  message:string
  event:string
}
export const initialCache=():State=>({
  now:0, entries:{}, removed:{}, db:{'jobs:1':'Platform engineer','jobs:2':'React developer'},
  metrics:{...counts},path:[],message:'Send a request to fill the selected key.',event:'Ready',
})
export function entryState(state:State,key:Key){
  const entry=state.entries[key]
  if(!entry) return state.removed[key] ?? 'Empty'
  return entry.value===state.db[key]?'Fresh':'Stale'
}
export function hitRate(metrics:typeof counts){
  return metrics.requests ? Math.round(100*metrics.hits/metrics.requests)+'%' : '—'
}
export function transition(state:State,action:Action,key:Key,seconds:number):State {
  if(!Number.isInteger(seconds)||seconds<1||seconds>3600) throw new RangeError('Use 1–3600 seconds')
  const s:State={...state,metrics:{...state.metrics},db:{...state.db},entries:{...state.entries},removed:{...state.removed},path:[]}
  const m=s.metrics
  const e=s.entries[key]
  switch(action){
    case 'read':
      m.requests++
      s.path=[
        ['Client','Application','Request'],
        ['Application','Redis','Lookup'],
        ['Redis','Application',e?'Cached value':'Miss'],
      ]
      if(e){
        m.hits++
        s.event='Hit'
        s.message='Returned “'+e.value+'” without a database read.'+(e.value!==s.db[key]?' The cached title is stale.':'')
      }else{
        m.misses++
        m.reads++
        m.writes++
        s.path.push(
          ['Application','PostgreSQL','Query'],
          ['PostgreSQL','Application','Record'],
          ['Application','Redis','Populate'],
        )
        s.entries[key]={value:s.db[key],created:s.now,expires:s.now+seconds}
        delete s.removed[key]
        s.event='Miss'
        s.message='Read “'+s.db[key]+'” from PostgreSQL and cached it for '+seconds+'s.'
      }
      s.path.push(['Application','Client','Response'])
      break
    case 'update':
      s.db[key]=s.db[key].startsWith('Senior ')?s.db[key].slice(7):'Senior '+s.db[key]
      s.event='Database updated'
      s.message=e?'Only the database changed. Compare the two titles before reading again.':'The next miss will load the revised title.'
      break
    case 'advance': {
      s.now+=seconds
      let removed=0
      for(const id of keys){
        const item=s.entries[id]
        if(item && item.expires<=s.now){
          delete s.entries[id]
          s.removed[id]='Expired'
          removed++
        }
      }
      m.expirations+=removed
      s.event=removed?'Expired':'Clock advanced'
      s.message=removed+' entries expired across both keys. A read never extends the deadline.'
      break
    }
    case 'invalidate':
    case 'clear': {
      const clear=action==='clear'
      const removed=clear?Object.keys(s.entries).length:Number(Boolean(e))
      for(const id of keys){
        if((clear || id===key) && s.entries[id]){
          delete s.entries[id]
          s.removed[id]='Invalidated'
        }
      }
      m.invalidations+=removed
      s.event=clear?'Cache cleared':removed?'Invalidated':'Already empty'
      s.message=removed+' entries removed. Database values stay intact.'
      break
    }
  }
  return s
}

export const guides: [string,Action[],Key,string][]=[
  ['Cold cache',[],'jobs:1','Send a request twice to observe the difference between a cache miss and a cache hit.'],
  ['Repeated request',['read'],'jobs:1','The first read filled Redis. Send again to bypass PostgreSQL.'],
  ['TTL expiration',['read','advance'],'jobs:1','Time reached the deadline. Read again to repopulate Redis.'],
  ['Stale data',['read','update'],'jobs:1','Read again. A valid TTL does not guarantee the latest title.'],
  ['Explicit invalidation',['read','update','invalidate'],'jobs:1','Read after eviction to fetch the revised title.'],
  ['Independent keys',['read'],'jobs:2','Key 1 is warm. Read key 2, then switch back to compare.'],
]
export function prepare(index:number){
  const state=guides[index][1].reduce((state,action)=>transition(state,action,keys[0],30),initialCache())
  return guides[index][2]===keys[0] ? state : {...state,path:[],event:'Key selected',message:'Key 2 is empty.'}
}
