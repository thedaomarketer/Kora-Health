import { ViewTransition, type ReactNode } from "react";

/** Used by template.tsx files: pages lift in on navigation where the browser supports it. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
