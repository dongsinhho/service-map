// Local preview only: stands in for the dashboard's '@kirocrew/app-sdk' (see vite.dev.config.ts).
// The last chat the app asked to open is kept on `window.__smapChat`, so a test can read it.
declare global {
  interface Window {
    __smapChat?: { message?: string; autoSend?: boolean }
  }
}

export const useChatLauncher = () => ({
  openChat: (opts?: { message?: string; autoSend?: boolean }) => {
    window.__smapChat = opts
    console.info('[preview] openChat', opts?.message?.slice(0, 60), '…')
  },
})
