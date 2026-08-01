import { Star, Users, FolderKanban } from "lucide-react";

const stats = [
  {
    icon: Star,
    value: "5.0",
    label: "Client rating",
    detail: "Across delivered projects",
  },
  {
    icon: Users,
    value: "40+",
    label: "Happy customers",
    detail: "Founders & growing teams",
  },
  {
    icon: FolderKanban,
    value: "60+",
    label: "Projects shipped",
    detail: "Web, mobile & AI builds",
  },
];

export function Stats() {
  return (
    <section
      id="stats"
      className="relative overflow-hidden bg-[#FAFAFA] py-14 dark:bg-background sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-[1.5rem] border border-[#0891B2]/15 bg-white p-6 shadow-[0_18px_40px_-28px_rgba(17,24,39,0.3)] transition-transform hover:-translate-y-0.5 dark:border-border dark:bg-card sm:p-7"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#CFFAFE] text-[#0E7490] dark:bg-primary/15 dark:text-primary">
                <stat.icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <p className="text-3xl font-bold tracking-tight text-[#111827] dark:text-foreground sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#0891B2]">{stat.label}</p>
              <p className="mt-1 text-sm text-[#111827]/50 dark:text-muted-foreground">
                {stat.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
