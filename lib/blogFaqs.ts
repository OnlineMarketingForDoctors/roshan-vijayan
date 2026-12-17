/**
 * The questions and answers inside a journal post.
 *
 * Posts keep their FAQs in the body rather than in a separate field, written as
 * an h2 whose heading mentions FAQs, then one h3 per question with the answer
 * in the paragraphs beneath it. That is how they are authored and how they
 * read, so the schema is derived from the body instead of asking an editor to
 * type every question twice.
 *
 * Only the run that follows the FAQ heading is read. A post that happens to use
 * h3 subheadings earlier on keeps them out of the markup, and a post with no
 * FAQ section returns nothing rather than inventing one.
 */

type Block = {
  _type?: string
  style?: string
  children?: {text?: string}[]
}

const textOf = (b: Block) => (b.children || []).map((c) => c.text || '').join('').trim()

/** True for the heading that opens an FAQ section, e.g. "Tummy Tuck Cost FAQs". */
const isFaqHeading = (b: Block) =>
  b.style === 'h2' && /\bfaqs?\b|frequently asked questions/i.test(textOf(b))

export type BlogFaq = {question: string; answer: string}

export function faqsFromBody(body: unknown): BlogFaq[] {
  if (!Array.isArray(body)) return []
  const blocks = body.filter((b): b is Block => (b as Block)?._type === 'block')

  const start = blocks.findIndex(isFaqHeading)
  if (start === -1) return []

  const out: BlogFaq[] = []
  let current: BlogFaq | null = null

  for (const b of blocks.slice(start + 1)) {
    // a later h2 ends the FAQ section
    if (b.style === 'h2') break

    if (b.style === 'h3') {
      if (current?.question && current.answer) out.push(current)
      const question = textOf(b)
      current = question ? {question, answer: ''} : null
      continue
    }

    // paragraphs under a question are its answer; several join into one
    if (current && (!b.style || b.style === 'normal')) {
      const t = textOf(b)
      if (t) current.answer = current.answer ? `${current.answer} ${t}` : t
    }
  }
  if (current?.question && current.answer) out.push(current)

  return out
}
