import { cache } from '@/content/lab'
import { pageMetadata } from '@/content/seo'
import { Shell } from '@/features/lab/Shell'
import { CacheLab } from '@/features/lab/CacheLab'

export const metadata=pageMetadata(cache.path,cache.meta)
export default function CachePage(){
  return <Shell kind="cache"><CacheLab /></Shell>
}
