import { useEffect, useState } from "react";
import { parseHash } from "../lib/router.js";

/**
 * The current route, re-parsed whenever the hash changes (links, back/forward).
 * `visit` goes up by one on every navigation. The hash alone can't tell two visits apart:
 * the shop page rewrites the address as you type (replaceState, which fires no event), so a
 * link back to "#/shop" looks like the page you were already on.
 */
export function useRoute(categoryIds) {
  const read = () => parseHash(window.location.hash, categoryIds);
  const [route, setRoute] = useState(() => ({ ...read(), visit: 0 }));

  useEffect(() => {
    const onChange = () => setRoute((prev) => ({ ...read(), visit: prev.visit + 1 }));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
    // categoryIds is a module-level constant; read() only depends on it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return route;
}
