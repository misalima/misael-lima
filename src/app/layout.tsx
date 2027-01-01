import type { ReactNode } from "react"

/**
 * Required root layout. Locale-specific <html>/<body> live in `[locale]/layout.tsx`.
 */
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children
}
