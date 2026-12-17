import { profile } from './profile'

function page(path:string,name:string,description:string){
  return {path,name,meta:{title:name+' | '+profile.name,description}}
}
export const lab=page('/lab','Engineering Lab','Explore HTTP requests and Redis caching with interactive local experiments inspired by Job Board.')
export const api=page('/lab/api-explorer','API Explorer','Build a request, test permissions and trace a simulated Job Board API response.')
export const cache=page('/lab/caching-simulator','Redis Caching Simulator','Compare cache hits and misses, change a database record and advance a virtual clock to expire keys.')
export const labPages=[lab,api,cache]
