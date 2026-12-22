import { pipeline } from '@/content/lab'
import { pageMetadata } from '@/content/seo'
import { Shell } from '@/features/lab/Shell'
import { PipelineLab } from '@/features/lab/PipelineLab'
import '@/styles/pipeline.css'

export const metadata = pageMetadata(pipeline.path, pipeline.meta)

export default function PipelinePage() {
  return <Shell kind="pipeline"><PipelineLab /></Shell>
}
