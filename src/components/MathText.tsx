import React, { useMemo } from 'react'
import katex from 'katex'

interface MathBlockProps {
  latex: string
  display?: boolean
  className?: string
}

export const MathFormula: React.FC<MathBlockProps> = ({
  latex,
  display = false,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        trust: false,
      })
    } catch {
      return latex
    }
  }, [latex, display])

  if (display) {
    return (
      <div
        className={`katex-block my-3 overflow-x-auto rounded-lg bg-paper-subtle/50 px-3.5 py-2.5 text-center dark:bg-zinc-900/55 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    )
  }

  return (
    <span
      className={`katex-inline mx-[0.1em] ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

/**
 * Robust linear state-machine rich text & math parser.
 * Properly handles:
 *  - Inline code: `...` (literal text, never triggers math or bold)
 *  - Display math: $$...$$
 *  - Inline math: $...$ (including escaped \$ inside math, and * inside math like $L^*$)
 *  - Bold: **...** (safely wraps nested $...$ and `...` without ever breaking on Kleene star `*`!)
 *  - Line breaks: \n
 */
export const MathText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const rendered = useMemo(() => parseRichText(text), [text])
  return <span className={className}>{rendered}</span>
}

function findMatchingDollar(s: string, start: number, isDouble: boolean): number {
  let i = start
  while (i < s.length) {
    if (s[i] === '\\') {
      i += 2
      continue
    }
    if (isDouble) {
      if (s[i] === '$' && s[i + 1] === '$') return i
    } else {
      if (s[i] === '\n') return -1
      if (s[i] === '$') return i
    }
    i++
  }
  return -1
}

function findMatchingBold(s: string, start: number): number {
  let i = start
  while (i < s.length) {
    // Skip inline code inside bold
    if (s[i] === '`') {
      const endCode = s.indexOf('`', i + 1)
      if (endCode !== -1) {
        i = endCode + 1
        continue
      }
    }
    // Skip math inside bold so Kleene `*` inside `$L^*$` never terminates bold!
    if (s[i] === '$') {
      const isDouble = s[i + 1] === '$'
      const endMath = findMatchingDollar(s, i + (isDouble ? 2 : 1), isDouble)
      if (endMath !== -1) {
        i = endMath + (isDouble ? 2 : 1)
        continue
      }
    }
    if (s[i] === '*' && s[i + 1] === '*') {
      return i
    }
    i++
  }
  return -1
}

function parseRichText(input: string, keyPrefix = 't'): React.ReactNode[] {
  const out: React.ReactNode[] = []
  let buf = ''
  let i = 0
  let k = 0

  const flush = () => {
    if (buf.length > 0) {
      out.push(buf)
      buf = ''
    }
  }

  while (i < input.length) {
    const ch = input[i]

    // Escaped literal dollar \$
    if (ch === '\\' && input[i + 1] === '$') {
      buf += '$'
      i += 2
      continue
    }

    // Newline
    if (ch === '\n') {
      flush()
      out.push(<br key={`${keyPrefix}-br-${k++}`} />)
      i += 1
      continue
    }

    // Inline code span `...`
    if (ch === '`') {
      const end = input.indexOf('`', i + 1)
      if (end !== -1) {
        flush()
        const code = input.slice(i + 1, end)
        out.push(
          <code
            key={`${keyPrefix}-c-${k++}`}
            className="mx-0.5 rounded bg-paper-subtle px-1.5 py-0.5 font-mono text-[0.86em] text-cobalt dark:bg-slate-800/90 dark:text-sky-300"
          >
            {code}
          </code>
        )
        i = end + 1
        continue
      }
    }

    // Display math $$...$$
    if (ch === '$' && input[i + 1] === '$') {
      const end = findMatchingDollar(input, i + 2, true)
      if (end !== -1) {
        flush()
        const inner = input.slice(i + 2, end).trim()
        out.push(<MathFormula key={`${keyPrefix}-dm-${k++}`} latex={inner} display />)
        i = end + 2
        continue
      }
    }

    // Inline math $...$
    if (ch === '$') {
      const end = findMatchingDollar(input, i + 1, false)
      if (end !== -1 && end > i + 1) {
        flush()
        const inner = input.slice(i + 1, end)
        out.push(<MathFormula key={`${keyPrefix}-im-${k++}`} latex={inner} />)
        i = end + 1
        continue
      }
    }

    // Bold **...**
    if (ch === '*' && input[i + 1] === '*') {
      const end = findMatchingBold(input, i + 2)
      if (end !== -1 && end > i + 2) {
        flush()
        const inner = input.slice(i + 2, end)
        out.push(
          <strong key={`${keyPrefix}-b-${k++}`} className="font-semibold text-ink dark:text-white">
            {parseRichText(inner, `${keyPrefix}-b${k}`)}
          </strong>
        )
        i = end + 2
        continue
      }
    }

    buf += ch
    i += 1
  }

  flush()
  return out
}
