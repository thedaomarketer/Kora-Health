"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CalendarCheck2, Check, Compass, HeartHandshake, MapPin, MessageCircle, Search, Sparkles, Video } from "lucide-react";
import { cn } from "@/lib/cn";
import { Reveal } from "./reveal";
import { Words } from "./words";

const STEPS = [
  { Icon: Compass, title: "Discover", text: "Search professionals by specialty, location, language, care type and more.", Screen: DiscoverScreen },
  { Icon: HeartHandshake, title: "Connect", text: "Save providers, request an appointment and message securely once connected.", Screen: ConnectScreen },
  { Icon: Sparkles, title: "Understand", text: "Use Kora AI to organize your concerns and prepare questions — in plain language.", Screen: UnderstandScreen },
  { Icon: CalendarCheck2, title: "Access care", text: "Get confirmations, reminders and details for virtual or in-person visits.", Screen: AccessScreen },
];

/**
 * Scroll story. On large screens (the `pin:` variant in globals.css) the
 * section stays in place while scrolling walks a phone through the four steps.
 * On phones, short windows and for reduced-motion users the same markup is a
 * plain list of illustrated cards: no pinning, nothing hidden.
 */
export function HowItWorks() {
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      if (distance <= 0) return; // not pinned
      const progress = Math.min(1, Math.max(0, -rect.top / distance));
      barRef.current?.style.setProperty("scale", `1 ${progress}`);
      setActive(Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-16">
      <div ref={trackRef} className="pin:h-[340vh]">
        <div className="container-page py-20 pin:sticky pin:top-16 pin:grid pin:h-[calc(100dvh-4rem)] pin:grid-cols-[1fr_24rem] pin:items-center pin:gap-16 pin:py-6">
          <div>
            <Reveal variant="words" className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">How Kora works</p>
              <h2 id="how-title" className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                <Words text="From first search to your appointment" />
              </h2>
            </Reveal>
            <div className="relative mt-10 pin:mt-8 pin:pl-6">
              <span aria-hidden className="absolute inset-y-0 left-0 hidden w-1 rounded-full bg-line pin:block" />
              <span ref={barRef} aria-hidden className="absolute inset-y-0 left-0 hidden w-1 origin-top scale-y-0 rounded-full bg-brand-600 pin:block" />
              <Reveal as="ol" variant="stagger" className="grid gap-6 sm:grid-cols-2 pin:grid-cols-1 pin:gap-2">
                {STEPS.map(({ Icon, title, text, Screen }, i) => (
                  <li key={title}>
                    <div
                      className={cn(
                        "h-full rounded-3xl bg-white p-6 shadow-[var(--shadow-card)] ring-1 ring-line/70",
                        "pin:flex pin:h-auto pin:gap-4 pin:px-5 pin:py-3.5 pin:transition-[background-color,box-shadow] pin:duration-300",
                        i !== active && "pin:bg-transparent pin:shadow-none pin:ring-0",
                      )}
                    >
                      <span
                        className={cn(
                          "grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-700 text-white pin:transition-colors pin:duration-300",
                          i !== active && "pin:bg-brand-50 pin:text-brand-700",
                        )}
                      >
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <div>
                        <p className="mt-4 text-sm font-semibold text-clay-600 pin:mt-0">Step {i + 1}</p>
                        <h3 className="text-lg font-semibold text-ink">{title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                      </div>
                      <div aria-hidden className="mt-5 rounded-2xl bg-canvas p-4 ring-1 ring-line/70 pin:hidden">
                        <Screen />
                      </div>
                    </div>
                  </li>
                ))}
              </Reveal>
            </div>
          </div>

          <div aria-hidden className="hidden pin:block">
            <div className="relative mx-auto h-[27rem] w-72 rounded-[2.75rem] bg-brand-950 p-2.5 shadow-[var(--shadow-lift)]">
              <div className="relative h-full overflow-hidden rounded-[2.25rem] bg-canvas">
                <div className="mx-auto mt-2.5 h-5 w-20 rounded-full bg-brand-950" />
                {STEPS.map(({ title, Screen }, i) => (
                  <div
                    key={title}
                    className={cn(
                      "absolute inset-x-5 bottom-5 top-14 transition-[opacity,translate,visibility] duration-500 ease-out",
                      i < active && "invisible -translate-y-10 opacity-0",
                      i > active && "invisible translate-y-10 opacity-0",
                    )}
                  >
                    <p className="mb-4 font-display text-xl font-semibold text-ink">{title}</p>
                    <Screen />
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-muted">Illustration with example content</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Example screens: generic placeholders only — no real people or statistics. */

function Tile({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-2xl bg-white p-3 ring-1 ring-line/70", className)}>{children}</div>;
}

function DiscoverScreen() {
  return (
    <div className="space-y-3">
      <Tile className="flex items-center gap-2 text-sm text-muted">
        <Search className="size-4 text-brand-700" /> Family doctor in Toronto
      </Tile>
      <div className="flex gap-1.5">
        {["Virtual", "French"].map((t) => (
          <span key={t} className="rounded-full bg-brand-700 px-2.5 py-1 text-xs font-medium text-white">{t}</span>
        ))}
      </div>
      {["w-28", "w-24"].map((w) => (
        <Tile key={w} className="flex items-center gap-3">
          <span className="size-10 shrink-0 rounded-xl bg-gradient-to-br from-brand-100 to-clay-100" />
          <span className="flex-1">
            <span className={cn("block h-2.5 rounded-full bg-stone-200", w)} />
            <span className="mt-2 flex items-center gap-1 text-xs text-muted"><MapPin className="size-3" /> Nearby</span>
          </span>
        </Tile>
      ))}
    </div>
  );
}

function ConnectScreen() {
  return (
    <div className="space-y-3">
      <Tile className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-800"><Check className="size-5" /></span>
        <span>
          <span className="block text-sm font-semibold text-ink">Request sent</span>
          <span className="block text-xs text-muted">Awaiting confirmation</span>
        </span>
      </Tile>
      <p className="ml-6 rounded-2xl rounded-br-md bg-brand-700 p-3 text-sm text-white">Do you offer evening visits?</p>
      <p className="mr-6 rounded-2xl rounded-bl-md bg-white p-3 text-sm text-ink ring-1 ring-line/70">Yes, on Tuesdays and Thursdays.</p>
      <p className="flex items-center gap-1.5 text-xs text-muted"><MessageCircle className="size-3.5" /> Only you and your provider</p>
    </div>
  );
}

function UnderstandScreen() {
  return (
    <div className="space-y-3">
      <div className="rounded-2xl bg-brand-800 p-3 text-white">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-brand-100"><Sparkles className="size-3.5" /> Kora AI</span>
        <span className="mt-2 block text-sm">Here are questions you could bring to your visit:</span>
      </div>
      {["What could be causing this?", "What should I watch for?", "When should I follow up?"].map((q) => (
        <Tile key={q} className="flex items-center gap-2 text-sm text-ink">
          <Check className="size-4 shrink-0 text-brand-700" /> {q}
        </Tile>
      ))}
      <p className="text-xs text-muted">General information, not a diagnosis.</p>
    </div>
  );
}

function AccessScreen() {
  return (
    <div className="space-y-3">
      <Tile>
        <span className="flex items-center gap-2 text-sm font-semibold text-ink"><CalendarCheck2 className="size-4 text-brand-700" /> Appointment confirmed</span>
        <span className="mt-3 block font-display text-2xl font-semibold text-ink">Tuesday, 6:30 PM</span>
        <span className="mt-1 flex items-center gap-1.5 text-xs text-muted"><Video className="size-3.5" /> Virtual visit</span>
      </Tile>
      <Tile className="text-sm text-ink">Reminder set for the day before</Tile>
      <Tile className="flex items-center gap-2 text-sm text-ink"><Check className="size-4 text-brand-700" /> 3 questions ready</Tile>
    </div>
  );
}
