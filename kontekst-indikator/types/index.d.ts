export type Tick = number

declare module 'claude-code' {
  interface PluginState {
    'kontekst-indikator': { tick: Tick }
  }
}
