'use client'

import { useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { Button } from '../components/ui'

export function ContactEmail({ email }: { email: string }) {
  const [message, setMessage] = useState('')
  const copied = message === 'Email address copied.'
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Email address copied.')
    } catch {
      setMessage('Copying was blocked. Select the email address to copy it manually.')
    }
  }
  return (
    <>
      <div data-reveal="links" className="actions">
        <a className="text-link" href={`mailto:${email}`}><Mail size={18} aria-hidden="true" />{email}</a>
        <Button variant="outline" onClick={copy}>{copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}Copy email address</Button>
      </div>
      <p className="support copy-feedback" role="status">{message}</p>
    </>
  )
}
