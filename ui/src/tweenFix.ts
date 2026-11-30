/**
 * Works around a bug between two libraries.
 *
 * three-render-objects (under 3d-force-graph) cancels an in-flight camera move
 * with `tween.remove()`. @tweenjs/tween.js dropped that method in v18, so any
 * new camera move or a drag that starts while the camera is still flying (Fit,
 * clicking a node, rotating right after opening 3D) throws
 * "t.remove is not a function".
 *
 * `stop()` alone is not enough: the library's own tween group would restart a
 * stopped tween that is still inside its duration. Setting the duration to 0
 * makes the group see it as finished and drop it on the next update.
 *
 * Remove this file once three-render-objects stops calling `remove()`.
 */
import { Tween } from '@tweenjs/tween.js'

const proto = Tween.prototype as unknown as { remove?: () => unknown; stop(): unknown; duration(ms: number): unknown }

if (typeof proto.remove !== 'function') {
  proto.remove = function (this: typeof proto) {
    this.stop()
    this.duration(0)
    return this
  }
}
