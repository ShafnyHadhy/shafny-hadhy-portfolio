import { api } from '@/content/lab'
import { pageMetadata } from '@/content/seo'
import { Shell } from '@/features/lab/Shell'
import { ApiExplorer } from '@/features/lab/ApiExplorer'

export const metadata=pageMetadata(api.path,api.meta)
export default function ApiPage(){
  return <Shell kind="api"><ApiExplorer /></Shell>
}
