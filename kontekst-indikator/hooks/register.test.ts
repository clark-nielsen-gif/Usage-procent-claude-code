import { expect, test } from 'claude-code/testing'
import { linje } from './register'

test('grøn, gul og rød', async () => {
  expect(linje(10, 20000, false)).toEqual({ farve: 'green', tekst: '10 % (20k tokens) · Samtalen er let' })
  expect(linje(55, 110000, false).farve).toBe('yellow')
  expect(linje(55, 110000, false).tekst).toContain('Overvej en ny samtale snart')
  expect(linje(85, 170000, true).farve).toBe('red')
  expect(linje(85, 170000, true).tekst).toBe('≈85 % (≈170k tokens) · Start en ny samtale')
  expect(linje(40, 1, false).farve).toBe('yellow')
  expect(linje(70, 1, false).farve).toBe('yellow')
  expect(linje(70.1, 1, false).farve).toBe('red')
})
