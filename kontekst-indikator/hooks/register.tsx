import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

// ---- Ændr grænserne her (procent af kontekstvinduet) ----
export const GUL_GRAENSE = 40
export const ROD_GRAENSE = 70
// ----------------------------------------------------------

export function niveau(procent: number) {
  if (procent > ROD_GRAENSE) return { farve: 'red', tekst: 'Start en ny samtale' }
  if (procent >= GUL_GRAENSE) return { farve: 'yellow', tekst: 'Overvej en ny samtale snart' }
  return { farve: 'green', tekst: 'Samtalen er let' }
}

export function linje(procent: number, tokens: number, erSkon: boolean) {
  const n = niveau(procent)
  const pre = erSkon ? '≈' : ''
  const k = tokens >= 1000 ? `${Math.round(tokens / 1000)}k` : `${tokens}`
  return { farve: n.farve, tekst: `${pre}${Math.round(procent)} % (${pre}${k} tokens) · ${n.tekst}` }
}

const tick = atom({ plugin: 'kontekst-indikator', key: 'tick' } as const, 0)

export const register: Register = on => {
  // Opdater efter hvert svar
  on('turn.complete', async ($, e, next) => {
    await update($, tick, n => n + 1)
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    await read($, tick)
    const { context } = await $.session.usage()
    let tokens = context.tokens
    let erSkon = false
    if (tokens === undefined) {
      // Skøn ud fra samtalens tekst: tegn / 4
      const msgs = await $.session.messages()
      tokens = Math.round(JSON.stringify(msgs).length / 4)
      erSkon = true
    }
    const procent = erSkon || context.percent === undefined
      ? (tokens / context.window) * 100
      : context.percent
    const l = linje(procent, tokens, erSkon)
    const { Box, Text } = $.ui.resolve(e)
    return (
      <Box>
        <Text color={l.farve} dimColor>{l.tekst}</Text>
      </Box>
    )
  })
}
