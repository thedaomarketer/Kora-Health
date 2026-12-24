"use client";

import { useLinkStatus } from "next/link";

/** Progress bar along the top of a card while its link is loading. Render inside the <Link>. */
export function LinkPending() {
  const { pending } = useLinkStatus();
  return pending ? <span aria-hidden className="link-pending" /> : null;
}
