import { cn } from "@/lib/utils";
import elivaLogo from "@/assets/logos/eliva.webp";
import fitretLogo from "@/assets/logos/fitret.webp";
import leanLogo from "@/assets/logos/lean.webp";
import subLogo from "@/assets/logos/sub.webp";
import therapyLogo from "@/assets/logos/therapy.webp";
import mediconnLogo from "@/assets/logos/mediconn.webp";
import wellnessLogo from "@/assets/logos/wellness.webp";

const clients = [
  { name: "Eliva Health", src: elivaLogo },
  // Has light lettering on a dark band, which a flat white silhouette would hide
  { name: "Subterraneus", src: subLogo, detailed: true },
  { name: "LeanBloom", src: leanLogo },
  { name: "MZ Therapeutic Consultants", src: therapyLogo },
  { name: "Fitret Counseling", src: fitretLogo },
  { name: "MediConnect", src: mediconnLogo },
  { name: "WellnessLink", src: wellnessLogo },
];

export function TrustedBy() {
  return (
    <section id="trusted" aria-label="Clients" className="marquee-wrap overflow-hidden py-12 md:py-16">
      <div className="marquee flex w-max items-center">
        {/* Two identical halves, so the loop has no seam */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {clients.map((c) => (
              <li key={c.name} className="px-8 md:px-14">
                <img
                  src={c.src}
                  alt={copy === 0 ? c.name : ""}
                  className={cn(
                    "h-20 w-auto max-w-none brightness-50 grayscale dark:invert md:h-24",
                    !c.detailed && "dark:brightness-0"
                  )}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
