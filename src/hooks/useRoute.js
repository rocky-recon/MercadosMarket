import { useEffect, useState } from "react";
import { parseHash } from "../lib/router.js";

/** The current route, re-parsed whenever the hash changes (links, back/forward). */
export function useRoute(categoryIds) {
  const read = () => ({ ...parseHash(window.location.hash, categoryIds), key: window.location.hash });
  const [route, setRoute] = useState(read);

  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
    // categoryIds is a module-level constant; read() only depends on it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return route;
}
