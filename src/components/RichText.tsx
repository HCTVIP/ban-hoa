import { parseBlocks } from '@/lib/richtext'

export function RichText({ text }: { text: string }) {
  return (
    <>
      {parseBlocks(text).map((b, i) =>
        b.type === 'h2' ? <h2 key={i}>{b.text}</h2> : b.type === 'ul' ? <ul key={i}>{b.items.map((t, k) => <li key={k}>{t}</li>)}</ul> : <p key={i}>{b.text}</p>
      )}
    </>
  )
}
