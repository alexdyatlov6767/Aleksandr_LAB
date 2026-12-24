import { useEffect, useState } from "react";

export function useRoute() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || "/catalog");
  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash.slice(1) || "/catalog");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  return route;
}

export function navigate(path) { window.location.hash = path; }
