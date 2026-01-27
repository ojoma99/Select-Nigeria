import { ArrowRight, Cpu, Globe2, Leaf, Users2, Zap } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { NewsTicker } from "@/components/NewsTicker";
import { SectionHeading } from "@/components/SectionHeading";
import { getOpportunitiesBySector } from "@/lib/data";

export default function Home() {
  const agriculture = getOpportunitiesBySector("Agriculture").slice(0, 2);
  const energy = getOpportunitiesBySector("Energy").slice(0, 2);
  const tech = getOpportunitiesBySector("Tech").slice(0, 2);

  return (
    <div className="pb-20">
      <Container className="pt-10 sm:pt-14">
        <div 
          className="grid gap-10 lg:grid-cols-12 lg:items-center relative rounded-[var(--radius-xl)] p-8 sm:p-12 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/images/Hero.png)',
          }}
        >
          <div className="absolute inset-0 bg-black/40 rounded-[var(--radius-xl)]" />
          <div className="relative z-10 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald/10 px-3 py-1 text-xs font-semibold text-emerald ring-1 ring-emerald/20">
              Nigeria • 2026 outlook
              <span className="h-1 w-1 rounded-full bg-emerald/60" />
              Investment promotion
            </div>

            <h1 className="mt-5 text-pretty text-4xl font-semibold tracking-tight text-ink dark:text-foreground sm:text-5xl">
              Nigeria 2026: Invest in Africa’s next growth engine.
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted">
              A high-trust, data-informed entry point into Nigeria’s priority
              sectors—built for institutional investors, operators, and diaspora
              capital.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/sectors" variant="primary">
                Explore Sectors <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/toolkit" variant="ghost">
                Investor Toolkit <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>

            <div className="mt-8 flex flex-wrap gap-2 text-xs text-ink/80 dark:text-foreground/80">
              {[
                "200M+ consumers",
                "Strategic energy & logistics corridors",
                "Deepening tech talent pipeline",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white/70 px-3 py-1 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 lg:col-span-5">
            <Card className="p-0">
              <div className="rounded-[var(--radius-xl)] bg-[linear-gradient(135deg,color-mix(in_oklab,var(--emerald)_16%,transparent),transparent_45%),linear-gradient(225deg,color-mix(in_oklab,var(--gold)_14%,transparent),transparent_55%)] p-6">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald">
                  Investor signal dashboard
                </div>
                <div className="mt-4 grid gap-3">
                  {[
                    { k: "Priority sectors", v: "Agriculture, Tech, Energy, Infrastructure" },
                    { k: "Deal focus", v: "Scalable platforms • Bankable PPPs • Export capacity" },
                    { k: "Support", v: "Advisory introductions • Path-to-licensing • Incentives guidance" },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="rounded-2xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10"
                    >
                      <div className="text-xs font-semibold text-ink/80 dark:text-foreground/80">
                        {row.k}
                      </div>
                      <div className="mt-1 text-sm text-ink dark:text-foreground">
                        {row.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="mt-14">
          <NewsTicker />
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="Why invest"
            title="A compelling case for long-term capital"
            description="Nigeria combines scale, resources, and a fast-evolving private sector. We highlight the fundamentals most relevant for investment committees."
          />

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Card>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20">
                <Users2 className="h-5 w-5 text-emerald" />
              </div>
              <div className="mt-4 text-base font-semibold text-ink dark:text-foreground">
                Demographics & demand
              </div>
              <p className="mt-2 text-sm leading-7 text-muted">
                A large, youthful market driving consumption, housing, and
                services—supporting scalable platforms.
              </p>
            </Card>

            <Card>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 ring-1 ring-gold/30">
                <Globe2 className="h-5 w-5 text-gold" />
              </div>
              <div className="mt-4 text-base font-semibold text-ink dark:text-foreground">
                Natural resources
              </div>
              <p className="mt-2 text-sm leading-7 text-muted">
                Competitive inputs for agro-processing, energy, and industrial
                value chains—enabling export and import substitution.
              </p>
            </Card>

            <Card>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20">
                <Cpu className="h-5 w-5 text-emerald" />
              </div>
              <div className="mt-4 text-base font-semibold text-ink dark:text-foreground">
                Tech talent & innovation
              </div>
              <p className="mt-2 text-sm leading-7 text-muted">
                A growing engineering workforce powering fintech, logistics, and
                enterprise tools for the African market.
              </p>
            </Card>
          </div>
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="Investment opportunities"
            title="Where capital is flowing"
            description="Three high-conviction opportunity areas with clear pathways to diligence. Each card includes illustrative deals from the mock dataset."
            right={
              <ButtonLink href="/sectors" variant="secondary" ariaLabel="View all sectors">
                View all sectors <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            }
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <Card className="group p-6 transition-all hover:ring-emerald/25 hover:shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20 transition group-hover:bg-emerald/15">
                    <Leaf className="h-6 w-6 text-emerald" />
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <h3 className="text-xl font-semibold tracking-tight text-ink dark:text-foreground">
                      Agriculture
                    </h3>
                    <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-ink ring-1 ring-gold/30 dark:text-foreground">
                      Priority
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Processing, storage, and export-grade logistics built for scale.
                  </p>
                  
                  <div className="mt-4 flex gap-4 text-xs">
                    <div>
                      <div className="font-semibold text-ink dark:text-foreground">2</div>
                      <div className="text-muted">Active deals</div>
                    </div>
                    <div>
                      <div className="font-semibold text-ink dark:text-foreground">$23M</div>
                      <div className="text-muted">Avg. ticket</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Sample opportunities
                </div>
                <div className="mt-3 grid gap-3">
                  {agriculture.map((o) => (
                    <div key={o.id} className="border-l-2 border-emerald/20 pl-3">
                      <div className="text-sm font-semibold text-ink dark:text-foreground">
                        {o.title}
                      </div>
                      <div className="mt-1 text-xs text-muted">
                        {o.location} • {o.ticketUSD} • {o.timeline}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <ButtonLink href="/sectors#agriculture" variant="ghost" className="w-full group-hover:bg-emerald/5">
                  Learn More <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </Card>

            <Card className="group p-6 transition-all hover:ring-emerald/25 hover:shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20 transition group-hover:bg-emerald/15">
                    <Zap className="h-6 w-6 text-emerald" />
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <h3 className="text-xl font-semibold tracking-tight text-ink dark:text-foreground">
                      Energy
                    </h3>
                    <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-ink ring-1 ring-gold/30 dark:text-foreground">
                      Bankable
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Industrial power reliability via embedded generation, metering, and analytics.
                  </p>
                  
                  <div className="mt-4 flex gap-4 text-xs">
                    <div>
                      <div className="font-semibold text-ink dark:text-foreground">2</div>
                      <div className="text-muted">Active deals</div>
                    </div>
                    <div>
                      <div className="font-semibold text-ink dark:text-foreground">$42M</div>
                      <div className="text-muted">Avg. ticket</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Sample opportunities
                </div>
                <div className="mt-3 grid gap-3">
                  {energy.map((o) => (
                    <div key={o.id} className="border-l-2 border-emerald/20 pl-3">
                      <div className="text-sm font-semibold text-ink dark:text-foreground">
                        {o.title}
                      </div>
                      <div className="mt-1 text-xs text-muted">
                        {o.location} • {o.ticketUSD} • {o.timeline}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <ButtonLink href="/sectors#energy" variant="ghost" className="w-full group-hover:bg-emerald/5">
                  Learn More <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </Card>

            <Card className="group p-6 transition-all hover:ring-emerald/25 hover:shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20 transition group-hover:bg-emerald/15">
                    <Cpu className="h-6 w-6 text-emerald" />
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <h3 className="text-xl font-semibold tracking-tight text-ink dark:text-foreground">
                      Tech
                    </h3>
                    <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-ink ring-1 ring-gold/30 dark:text-foreground">
                      Scalable
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Platforms powering SME productivity, identity, and financial infrastructure.
                  </p>
                  
                  <div className="mt-4 flex gap-4 text-xs">
                    <div>
                      <div className="font-semibold text-ink dark:text-foreground">2</div>
                      <div className="text-muted">Active deals</div>
                    </div>
                    <div>
                      <div className="font-semibold text-ink dark:text-foreground">$7M</div>
                      <div className="text-muted">Avg. ticket</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Sample opportunities
                </div>
                <div className="mt-3 grid gap-3">
                  {tech.map((o) => (
                    <div key={o.id} className="border-l-2 border-emerald/20 pl-3">
                      <div className="text-sm font-semibold text-ink dark:text-foreground">
                        {o.title}
                      </div>
                      <div className="mt-1 text-xs text-muted">
                        {o.location} • {o.ticketUSD} • {o.timeline}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <ButtonLink href="/sectors#tech" variant="ghost" className="w-full group-hover:bg-emerald/5">
                  Learn More <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </Card>
          </div>

          <div className="mt-10 rounded-[var(--radius-xl)] bg-emerald/10 p-6 ring-1 ring-emerald/20">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm font-semibold text-ink dark:text-foreground">
                  Need help navigating licensing, incentives, or partners?
                </div>
                <p className="mt-1 text-sm text-muted">
                  Contact an advisor for introductions and a clear next-step
                  checklist.
                </p>
              </div>
              <ButtonLink href="/contact" variant="primary">
                Contact an Advisor <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
