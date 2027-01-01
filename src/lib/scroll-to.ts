export function scrollBehavior(): ScrollBehavior {
  if (typeof window === "undefined") return "auto";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth";
}

/** Scroll to a hash target, or to the top of the page when the hash is empty. */
export function scrollToHash(hash: string, behavior: ScrollBehavior = scrollBehavior()) {
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  const el = id ? document.getElementById(id) : null;
  if (el) {
    el.scrollIntoView({ behavior, block: "start" });
    return;
  }
  window.scrollTo({ top: 0, left: 0, behavior });
}
