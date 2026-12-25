import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

/** True while the element is on screen, or within the margin of it. */
export function useInView(ref: RefObject<Element | null>, margin = "0px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const watcher = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: margin });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, [ref, margin]);
  return inView;
}

const query = "(prefers-reduced-motion: reduce)";
const listen = (changed: () => void) => {
  const media = matchMedia(query);
  media.addEventListener("change", changed);
  return () => media.removeEventListener("change", changed);
};

export const useReducedMotion = () => useSyncExternalStore(listen, () => matchMedia(query).matches, () => false);
