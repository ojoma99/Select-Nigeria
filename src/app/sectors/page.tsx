import type { Metadata } from "next";
import { Building2, Cpu, Sprout, Zap } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { getOpportunitiesBySector } from "@/lib/data";
import type { Opportunity } from "@/lib/types";

export const metadata: Metadata = {
  title: "Investment Sectors",
  description:
    "Explore Nigeria’s priority investment sectors: Agriculture, Tech, Energy, and Infrastructure.",
};

const sectors = [
  {
    key: "Agriculture" as Opportunity["sector"],
    title: "Agriculture",
    icon: Sprout,
    description:
      "Value chains with scale: processing, storage, logistics, and export readiness.",
    bullets: ["Agro-processing", "Cold-chain & logistics", "Export corridors"],
  },
  {
    key: "Tech" as Opportunity["sector"],
    title: "Tech",
    icon: Cpu,
    description:
      "Platform businesses powering productivity, payments, identity, and trade.",
    bullets: ["Fintech infrastructure", "SME SaaS", "Cybersecurity & RegTech"],
  },
  {
    key: "Energy" as Opportunity["sector"],
    title: "Energy",
    icon: Zap,
    description:
      "Reliable power for growth: embedded generation, metering, and grid upgrades.",
    bullets: ["Embedded power", "Metering & analytics", "Industrial offtake"],
  },
  {
    key: "Infrastructure" as Opportunity["sector"],
    title: "Infrastructure",
    icon: Building2,
    description:
      "Bankable PPPs and resilient assets across logistics, housing, and industrial parks.",
    bullets: ["Trade logistics", "Housing PPPs", "Industrial infrastructure"],
  },
] as const;

export default function SectorsPage() {
  return (
    <Container className="py-14">
      <SectionHeading
        eyebrow="Investment sectors"
        title="Priority sectors for investment in Nigeria"
        description="Corporate-minimalist overview of Nigeria’s high-conviction sectors. Each sector includes illustrative opportunities to help you begin scoping."
      />

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {sectors.map((s) => {
          const Icon = s.icon;
          const allOpps = getOpportunitiesBySector(s.key);
          const opps = allOpps.slice(0, 2);

          return (
            <div key={s.key} id={s.key.toLowerCase()}>
              <Card className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20">
                    <Icon className="h-5 w-5 text-emerald" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink dark:text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    {s.description}
                  </p>
                </div>

                <div className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-ink ring-1 ring-gold/30 dark:text-foreground">
                  {allOpps.length} opportunities
                </div>
              </div>

              <ul className="mt-5 grid gap-2 text-sm text-ink/80 dark:text-foreground/80">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Featured opportunities
                </div>
                <div className="mt-3 grid gap-2">
                  {opps.map((o) => (
                    <div key={o.id} className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-ink dark:text-foreground">
                          {o.title}
                        </div>
                        <div className="mt-1 text-xs text-muted">
                          {o.location} • {o.ticketUSD} • {o.timeline}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact" variant="primary" className="sm:flex-1">
                  Contact an Advisor
                </ButtonLink>
                <ButtonLink href="/toolkit" variant="ghost" className="sm:flex-1">
                  Investor Toolkit
                </ButtonLink>
              </div>
              </Card>
            </div>
          );
        })}
      </div>
    </Container>
  );
}

