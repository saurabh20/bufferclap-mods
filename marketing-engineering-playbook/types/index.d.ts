export type Stage = number

declare module 'claude-code' {
  interface PluginState {
    'marketing-engineering-playbook': {
      section: string
      stage: number
      page: number
      isBandHidden: boolean
      checks: Record<string, boolean>
    }
  }
}
