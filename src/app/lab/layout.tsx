import type { ReactNode } from 'react'
import { Container } from '@/components/ui'
import '@/styles/lab.css'

export default function LabLayout({children}:{children:ReactNode}){
  return <Container className="workbench">{children}</Container>
}
