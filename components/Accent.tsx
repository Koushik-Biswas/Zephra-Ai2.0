import { Fragment } from 'react'

/** Renders "{phrase}" in a title as the serif italic accent. Copy stays plain text in lib/content.ts. */
export function Accent({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\{[^}]+\})/).map((part, i) =>
        part.startsWith('{') ? (
          <em key={i} className="accent">
            {part.slice(1, -1)}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

/** Plain-text version for metadata & schema. */
export const plain = (text: string) => text.replace(/[{}]/g, '')
