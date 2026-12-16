'use client'

import { useState } from 'react'

export function ContactEmail({ email }: { email: string }) {
  const [message, setMessage] = useState('')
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
      <div className="links">
        <a href={`mailto:${email}`}>{email}</a>
        <button type="button" onClick={copy}>Copy email address</button>
      </div>
      <p role="status">{message}</p>
    </>
  )
}
