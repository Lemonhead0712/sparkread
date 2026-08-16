"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error(error);
  }, [error]);

  function handleStartOver() {
    try {
      window.localStorage.removeItem("ignite-progress");
      window.localStorage.removeItem("ignite-pairs");
      window.localStorage.removeItem("ignite-round-history");
    } catch {
      // storage unavailable — ignore
    }
    window.location.href = "/";
  }

  return (
    <div className="relative z-[1] mx-auto flex min-h-dvh w-full max-w-app flex-col items-center justify-center gap-[18px] pl-[max(20px,env(safe-area-inset-left))] pr-[max(20px,env(safe-area-inset-right))] pt-[max(22px,env(safe-area-inset-top))] pb-[max(22px,env(safe-area-inset-bottom))] text-center md:min-h-[640px] md:max-h-[85dvh] md:max-w-[560px] md:rounded md:border md:border-line md:bg-[rgba(43,24,48,.45)] md:px-8 md:py-8 md:shadow-[0_30px_90px_rgba(0,0,0,.5)] lg:max-w-[600px]">
      <h1 className="font-serif text-title font-normal leading-[1.18]">Something went sideways.</h1>
      <p className="mb-0 max-w-[32ch] text-body text-ivory-dim">
        That wasn&rsquo;t supposed to happen. You can try again, or start over from scratch.
      </p>
      <button
        onClick={reset}
        className="w-full rounded-full px-7 py-4 font-sans font-semibold text-base text-night bg-gradient-to-r from-[var(--ember-1)] to-[var(--ember-2)] shadow-[0_8px_28px_rgba(255,107,74,.26)] transition-transform active:scale-[.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ivory"
      >
        Try again
      </button>
      <button
        onClick={handleStartOver}
        className="w-full rounded-full px-7 py-4 font-sans font-semibold text-base text-ivory bg-transparent border border-line shadow-none transition-transform active:scale-[.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--ember-2)]"
      >
        Start over
      </button>
    </div>
  );
}
