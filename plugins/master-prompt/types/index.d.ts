export type Limit = { kind: string; percentUsed: number; resetsAt?: string }

declare module 'claude-code' {
  interface PluginState {
    'master-prompt': { limits: Limit[]; isBusy: boolean }
  }
}
