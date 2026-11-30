import type { CSSProperties } from "react";

/** Typed helper for CSS custom properties in inline styles, e.g. style={vars({ "--i": 2 })}. */
export const vars = (o: Record<string, string | number>, base?: CSSProperties): CSSProperties =>
  ({ ...(base ?? {}), ...o }) as unknown as CSSProperties;
