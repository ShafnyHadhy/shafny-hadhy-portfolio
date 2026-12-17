export const routes = [
  { method: 'GET', path: '/api/jobs' },
  { method: 'GET', path: '/api/jobs/:id' },
  { method: 'POST', path: '/api/applications/:jobId' },
  { method: 'PATCH', path: '/api/jobs/:id' },
] as const

export const actors = ['Visitor', 'Job seeker', 'Employer A', 'Employer B'] as const
type Actor = typeof actors[number]
type Job = { id: string; title: string; owner: 'Employer A' | 'Employer B'; open: boolean }
export type Store = { jobs: Job[]; applications: {jobId:string; coverLetter:string}[] }
export function initialStore(): Store {
  return { jobs: [
    { id: '1', title: 'Platform engineer', owner: 'Employer A', open: true },
    { id: '2', title: 'React developer', owner: 'Employer B', open: true },
    { id: '3', title: 'Data analyst', owner: 'Employer A', open: false },
  ], applications: [] }
}
export type Draft = {
  route: typeof routes[number]
  actor: Actor
  id: string
  search: string
  limit: string
  contentType: string
  body: string
}
export const defaults: Draft = {
  route: routes[0], actor: 'Visitor', id: '1', search: '', limit: '10',
  contentType: 'application/json', body: '{\n  "coverLetter": "I build APIs."\n}',
}
const patch: Partial<Draft> = {route: routes[3], body: '{\n  "title": "Senior engineer"\n}'}
export const scenarios: [string, Partial<Draft>][] = [
  ['Available jobs', {}],
  ['Search jobs', {search:'React'}],
  ['Single job', {route: routes[1]}],
  ['Apply for a job', {route: routes[2], actor:'Job seeker'}],
  ['Invalid body', {route: routes[2], actor:'Job seeker', body:'{"coverLetter": 42}'}],
  ['Missing token', {route: routes[2]}],
  ['Wrong role', {route: routes[2], actor:'Employer A'}],
  ['Edit my job', {...patch, actor:'Employer A'}],
  ['Edit another employer’s job', {...patch, actor:'Employer B'}],
  ['Missing job', {route: routes[1], id:'99'}],
]
export function preset(index: number): Draft {
  return {...defaults, ...scenarios[index][1]}
}
export const statusText = {200:'OK',201:'Created',400:'Bad Request',401:'Unauthorized',403:'Forbidden',404:'Not Found',409:'Conflict'}
type Status = keyof typeof statusText
type Stage = 'Client' | 'Router' | 'Headers' | 'Identity' | 'Role' | 'Validation' | 'Database' | 'Ownership' | 'Business rule' | 'Write' | 'Response'
export type Step = {stage: Stage; detail: string; failed?: boolean}
export type Result = {
  status: Status
  headers: Record<string,string>
  json: string
  explanation: string
  trace: Step[]
  store: Store
}
export function address(d: Draft) {
  const query = new URLSearchParams()
  if (d.search) query.set('search',d.search)
  if (d.limit) query.set('limit',d.limit)
  return d.route.path === '/api/jobs' ? d.route.path + (query.size ? '?' + query : '')
    : d.route.path.replace(/:.+$/,encodeURIComponent(d.id))
}

type Validation = {valid:false; error:string} | {valid:true; value:string}
function validateBody(body:string, edit:boolean):Validation {
  let input:unknown
  try { input=JSON.parse(body) } catch { return {valid:false,error:'Enter valid JSON with double-quoted keys.'} }
  if (!input || typeof input!=='object' || Array.isArray(input)) return {valid:false,error:'Expected a JSON object.'}
  const field=edit?'title':'coverLetter'
  if(Object.keys(input).some(k=>k!==field)) return {valid:false,error:'Only '+field+' is supported here.'}
  const value:unknown = edit ? ('title' in input ? input.title : '') : ('coverLetter' in input ? input.coverLetter : '')
  if(typeof value!=='string' || (edit && !value.trim()) || value.length>200)
    return {valid:false,error:field+' must be text up to 200 characters.'+(edit?' A title is required.':'')}
  return {valid:true,value:value.trim()}
}

export function execute(d:Draft, store:Store):Result {
  const {method,path}=d.route
  const trace:Step[]=[{stage:'Client',detail:method+' '+address(d)},{stage:'Router',detail:'Matched '+path}]
  const step=(stage:Stage,detail:string)=>trace.push({stage,detail})
  function finish(status:Status,explanation:string,data:unknown,next=store):Result {
    const headers:Record<string,string>={'Content-Type':'application/json'}
    if(status===401) headers['WWW-Authenticate']='Bearer'
    step('Response',status+' '+statusText[status])
    return {status,explanation,trace,headers,json:JSON.stringify(data,null,2),store:next}
  }
  function reject(stage:Stage,status:400|401|403|404|409,error:string) {
    trace.push({stage,detail:error,failed:true})
    return finish(status,error,{error})
  }
  const edit=method==='PATCH'
  let value=''
  if(method!=='GET'){
    if(d.contentType!=='application/json') return reject('Headers',400,'This simulation requires a JSON content type.')
    step('Headers','JSON input enabled')
    if(d.actor==='Visitor') return reject('Identity',401,'No mock token. Choose a signed-in identity.')
    step('Identity','Mock token identifies '+d.actor)
    if(edit ? d.actor==='Job seeker' : d.actor!=='Job seeker')
      return reject('Role',403,edit?'Only employers may edit jobs.':'Only job seekers may apply.')
    step('Role',edit?'Employer may request an edit':'Job seeker may apply')
    const check=validateBody(d.body,edit)
    if(!check.valid) return reject('Validation',400,check.error)
    value=check.value
    step('Validation','Accepted '+(edit?'job title':'application fields'))
  }
  if(path==='/api/jobs'){
    if(!/^([1-9]|[1-4]\d|50)$/.test(d.limit)) return reject('Validation',400,'Set limit to a whole number from 1 to 50.')
    step('Validation','Valid result limit')
    const jobs=store.jobs.filter(j=>j.open && j.title.toLowerCase().includes(d.search.trim().toLowerCase())).slice(0,Number(d.limit))
    step('Database','Filter open titles and apply limit')
    return finish(200,'Public read returned '+jobs.length+' matching jobs.',{jobs})
  }
  if(!/^\d+$/.test(d.id)) return reject('Validation',400,'Use a numeric job ID.')
  const job=store.jobs.find(j=>j.id===d.id)
  if(!job) return reject('Database',404,'No job matches this ID.')
  step('Database','Read job '+job.id)
  if(method==='GET') return finish(200,'This public resource needs no token.',job)
  if(edit){
    if(d.actor!==job.owner) return reject('Ownership',403,'The employer is authenticated but another employer owns this job.')
    step('Ownership','Owner matches the selected employer')
    const updated={...job,title:value}
    step('Write','Saved the new title locally')
    return finish(200,'Read the job again to see the edit.',updated,{...store,jobs:store.jobs.map(j=>j===job?updated:j)})
  }
  if(!job.open) return reject('Business rule',400,'This job is closed.')
  step('Business rule','Job accepts applications')
  if(store.applications.some(a=>a.jobId===job.id)) return reject('Write',409,'This seeker has already applied. The unique pair prevents a duplicate.')
  step('Write','Inserted one job and seeker pair')
  return finish(201,'Application saved locally. Send again to test the duplicate constraint.',
    {jobId:job.id,coverLetter:value},{...store,applications:[...store.applications,{jobId:job.id,coverLetter:value}]})
}
