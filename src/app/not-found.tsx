import Link from 'next/link'

export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <Link className="inline-block py-3 underline" href="/">Return home</Link>
    </>
  )
}
