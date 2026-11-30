/**
 * The Kiro Crew host API, read behind a feature check.
 *
 * A NAMED import of a name the host's module does not export fails the whole
 * bundle at link time, so an older host would show a blank page instead of a
 * slightly plainer one. The module is read as a namespace and each name is
 * tested with `in` first.
 */
import * as sdk from '@kirocrew/app-sdk'

const hostUseChatLauncher = 'useChatLauncher' in sdk ? sdk.useChatLauncher : undefined

/** True when this host can open a chat with a prefilled message. Fixed for the life of the page. */
export const canOpenChat = typeof hostUseChatLauncher === 'function'

/**
 * A function that opens a new chat with `message` typed in but NOT sent, so the
 * person reads it first. Null on a host without a chat launcher (callers then
 * offer "Copy prompt").
 */
export function useChatOpener(): ((message: string) => void) | null {
  // The hook is present or absent for the whole life of the page, so this is
  // called the same way on every render.
  const launcher = hostUseChatLauncher ? hostUseChatLauncher() : null
  return launcher ? (message) => launcher.openChat({ message, autoSend: false }) : null
}
