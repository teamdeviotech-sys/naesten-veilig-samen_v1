import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/**
 * A short fade when the visitor moves to another page. The first page load is never faded, so the
 * server-rendered page is visible at once.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const first = useRef(pathname);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    if (pathname !== first.current) setMoved(true);
  }, [pathname]);

  return (
    <div key={pathname} className={moved ? "page-enter" : undefined}>
      {children}
    </div>
  );
}
