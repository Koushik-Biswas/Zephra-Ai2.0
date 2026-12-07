export function Wordmark({ href = '/' }: { href?: string }) {
  return (
    <a className="wordmark" href={href} aria-label="Zephra AI home">
      <svg className="wordmark-mark" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="var(--accent)" />
        <path d="M10 10.5h12l-12 11h12" fill="none" stroke="var(--accent-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      zephra<span>AI</span>
    </a>
  )
}
