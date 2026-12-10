import type { ReactNode } from "react";

/**
 * Page transition: the page fades and rises in each time the route's top segment changes
 * (templates remount on navigation). Plain CSS (`.page-enter` in globals.css), so the content
 * is visible with JavaScript off and the animation starts at first paint, not after hydration.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter w-full flex-1 flex flex-col">{children}</div>;
}
