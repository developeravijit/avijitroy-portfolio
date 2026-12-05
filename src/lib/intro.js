// Tiny coordination layer: the loader announces when the page may start animating in.
let done = false;

export const isIntroDone = () => done;

export function finishIntro() {
  if (done) return;
  done = true;
  window.dispatchEvent(new Event("intro:done"));
}

/** Run `cb` once the intro has finished (immediately if it already has). Returns a cleanup. */
export function onIntro(cb) {
  if (done) {
    cb();
    return () => {};
  }
  window.addEventListener("intro:done", cb, { once: true });
  return () => window.removeEventListener("intro:done", cb);
}
