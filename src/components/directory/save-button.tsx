"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

/** Submit button for the save form. The icon pops only once the server confirms the change. */
export function SaveButton({ saved }: { saved: boolean }) {
  const { pending } = useFormStatus();
  const [initial] = useState(saved);
  const [changed, setChanged] = useState(false);
  if (saved !== initial && !changed) setChanged(true);
  const Icon = saved ? BookmarkCheck : Bookmark;
  return (
    <Button type="submit" variant="secondary" className="w-full" aria-pressed={saved} aria-busy={pending} disabled={pending}>
      <Icon key={String(saved)} aria-hidden className={cn("size-5", saved && "text-brand-700", changed && "icon-pop")} />
      {saved ? "Saved" : "Save provider"}
    </Button>
  );
}
