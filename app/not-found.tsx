import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="notfound">
      <p className="eyebrow">404</p>
      <h1>This page took a different journey.</h1>
      <Link className="btn btn-primary" href="/">
        Back to Zephra
      </Link>
    </main>
  )
}
