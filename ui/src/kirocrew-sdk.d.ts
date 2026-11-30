/**
 * Types for the one host module this bundle imports. It is not on npm: the
 * dashboard's import map serves it at runtime, so only the names this app uses
 * are declared. `useChatLauncher` is typed `| undefined` because it is read
 * through a feature check in hostSdk.ts: a host that lacks it must not break
 * the whole page at link time.
 */
declare module '@kirocrew/app-sdk' {
  export interface ChatLaunchOptions {
    agent?: string
    message?: string
    autoSend?: boolean
  }
  export const useChatLauncher: (() => { openChat: (opts?: ChatLaunchOptions) => void }) | undefined
}
