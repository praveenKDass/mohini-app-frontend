// Marks that this page is about to reload.
//
// window.location.reload() is not instant: the current page keeps running until the new one
// replaces it. On iOS (WebKit), starting the reload cancels the page's in-flight requests and
// reports them as failed while the old page's code is still running. Code that reacts to those
// failures, for example by redirecting, must check isPageReloading() and do nothing.
// The flag lives in memory only, so the reloaded page always starts with it false.

let reloading = false

export function isPageReloading() {
  return reloading
}

// Set the flag before changing any state that the reload is meant to reset.
export function markPageReloading() {
  reloading = true
}

export function reloadPage() {
  reloading = true
  window.location.reload()
}
