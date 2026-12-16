import { useEffect, useState } from "react";

const P = "bhasha_";

export function load<T>(k: string, d: T): T {
  try {
    const v = localStorage.getItem(P + k);
    return v == null ? d : (JSON.parse(v) as T);
  } catch {
    return d;
  }
}

export function save(k: string, v: unknown) {
  try {
    localStorage.setItem(P + k, JSON.stringify(v));
  } catch {
    /* storage may be unavailable */
  }
}

export function useStored<T>(k: string, d: T): [T, (v: T | ((p: T) => T)) => void] {
  const [v, setV] = useState<T>(() => load(k, d));
  useEffect(() => {
    setV(load(k, d));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k]);
  const set = (nv: T | ((p: T) => T)) => {
    setV((prev) => {
      const next = typeof nv === "function" ? (nv as (p: T) => T)(prev) : nv;
      save(k, next);
      return next;
    });
  };
  return [v, set];
}
