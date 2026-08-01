import { useEffect, useRef } from "react";
import gsap from "gsap";
import elivaLogo from "@/assets/logos/eliva.png";
import fitretLogo from "@/assets/logos/fitret.png";
import leanLogo from "@/assets/logos/lean.png";
import subLogo from "@/assets/logos/sub.png";
import therapyLogo from "@/assets/logos/therapy.png";
import mediconnLogo from "@/assets/logos/mediconn.png";
import wellnessLogo from "@/assets/logos/wellness.png";

const clients = [
  { name: "Eliva", src: elivaLogo },
  { name: "Subterraneus", src: subLogo },
  { name: "LeanBloom", src: leanLogo },
  { name: "MZ Therapeutic Consultants", src: therapyLogo },
  { name: "Fitret", src: fitretLogo },
  { name: "Mediconn", src: mediconnLogo },
  { name: "WellnessLink", src: wellnessLogo },
];

function LogoItem({ name, src }: { name: string; src: string }) {
  return (
    <div className="flex h-36 w-[220px] shrink-0 items-center justify-center px-2 sm:h-40 sm:w-[240px] sm:px-3">
      <img
        src={src}
        alt={name}
        className="trusted-logo max-h-28 w-auto max-w-[200px] object-contain sm:max-h-32 sm:max-w-[220px]"
      />
    </div>
  );
}

export function TrustedBy() {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.to(row, {
      xPercent: -50,
      duration: 32,
      ease: "none",
      repeat: -1,
    });

    const pause = () => tween.pause();
    const play = () => tween.play();
    const parent = row.parentElement;
    parent?.addEventListener("mouseenter", pause);
    parent?.addEventListener("mouseleave", play);

    return () => {
      tween.kill();
      parent?.removeEventListener("mouseenter", pause);
      parent?.removeEventListener("mouseleave", play);
    };
  }, []);

  const loop = [...clients, ...clients];

  return (
    <section
      id="trusted"
      className="relative overflow-hidden border-y border-[#0891B2]/10 bg-[#FAFAFA] py-14 dark:border-border dark:bg-background sm:py-16"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 50% 80% at 50% 50%, rgba(207,250,254,0.55), transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.22em] text-[#0891B2]">
          Trusted by
        </p>
      </div>

      <div className="relative">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FAFAFA] to-transparent dark:from-background sm:w-24"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FAFAFA] to-transparent dark:from-background sm:w-24"
          aria-hidden
        />

        <div className="overflow-hidden">
          <div ref={rowRef} className="flex w-max items-center gap-0 sm:gap-1">
            {loop.map((client, i) => (
              <LogoItem
                key={`${client.name}-${i}`}
                name={client.name}
                src={client.src}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
