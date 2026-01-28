import type { Metadata } from "next";
import Image from "next/image";
import {
  BadgePercent,
  Flame,
  Fuel,
  Globe,
  Leaf,
  MapPinned,
  MapPin,
  Ship,
} from "lucide-react";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { TradeContactForm } from "./TradeContactForm";
import exportsData from "@/data/exports.json";

export const metadata: Metadata = {
  title: "Select Nigeria — Trade & Exports",
  description:
    "Explore Nigeria’s export categories, trade routes, and incentives — and connect with export hubs to activate your trade plan.",
};

type ExportCategory = {
  id: string;
  name: string;
  sector: string;
  icon: React.ComponentType<{ className?: string }>;
  marketPotential: number; // 0-100
  signal: "High" | "Strong" | "Growing";
  period: string;
  volumeLabel: string;
  keyMarkets: string[];
};

const iconMap = {
  Fuel,
  Flame,
  Leaf,
} as const;

function formatCompactNumber(n: number) {
  if (n >= 1_000_000_000_000) return `${(n / 1_000_000_000_000).toFixed(2)}T`;
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return `${n}`;
}

function formatVolumeLabel(volume: {
  value: number;
  unit: string;
  type?: string;
}) {
  if (volume.unit === "NGN") return `₦${formatCompactNumber(volume.value)} (${volume.type === "export_value" ? "value" : "NGN"})`;
  if (volume.unit.toLowerCase() === "bpd") return `${formatCompactNumber(volume.value)} b/d`;
  return `${formatCompactNumber(volume.value)} ${volume.unit}`;
}

const exportCategories: ExportCategory[] = exportsData.exports.map((exp) => {
  const Icon = iconMap[(exp.icon as keyof typeof iconMap) ?? "Leaf"] ?? Leaf;
  return {
    id: exp.id,
    name: exp.name,
    sector: exp.sector,
    icon: Icon,
    marketPotential: exp.market_potential,
    signal: exp.signal as ExportCategory["signal"],
    period: exp.period,
    volumeLabel: formatVolumeLabel(exp.volume),
    keyMarkets: exp.top_destinations.map((d) => d.country),
  };
});

const incentives = [
  {
    name: "EEG — Export Expansion Grant",
    benefit: "Post-shipment incentive to boost non-oil exports and improve competitiveness.",
    who: "Qualified exporters meeting NEPC guidelines.",
  },
  {
    name: "Free Trade Zone (FTZ) Tax Holidays",
    benefit:
      "Corporate tax relief and streamlined operations within designated zones.",
    who: "Manufacturers and exporters operating in FTZs.",
  },
  {
    name: "Duty Drawback / Duty Suspension",
    benefit:
      "Relief on duties for inputs used in producing exportable goods (where applicable).",
    who: "Export-oriented manufacturers and processors.",
  },
  {
    name: "Export Credit & Financing Support",
    benefit:
      "Working capital and trade finance to fulfill orders and manage logistics.",
    who: "Exporters with verified contracts and bankable documentation.",
  },
];

function scoreTone(score: number) {
  if (score >= 85) return "bg-emerald/10 text-emerald ring-1 ring-emerald/20";
  if (score >= 75) return "bg-gold/15 text-gold ring-1 ring-gold/30";
  return "bg-white/70 text-ink/80 ring-1 ring-black/5 dark:bg-white/[0.03] dark:text-foreground/80 dark:ring-white/10";
}

export default function TradePage() {
  return (
    <Container className="py-14">
      <SectionHeading
        eyebrow="Select Nigeria"
        title="Trade & Export Opportunities"
        description="A dashboard view of Nigeria’s top export categories, global trade route potential, and incentives — designed to help you move from insight to shipment."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Export Categories */}
        <div className="lg:col-span-7">
          <Card className="p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-ink dark:text-foreground">
                  Export Categories
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Major Nigerian exports, with market potential scores and top
                  destination markets.
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-2 rounded-full bg-emerald/10 px-3 py-1.5 text-xs font-semibold text-emerald ring-1 ring-emerald/20">
                <Globe className="h-3.5 w-3.5" />
                Global demand signals
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {exportCategories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={cat.id}
                    className="rounded-[var(--radius-xl)] bg-white/70 p-5 ring-1 ring-black/5 shadow-sm transition hover:shadow-md dark:bg-white/[0.03] dark:ring-white/10"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20">
                          <Icon className="h-5 w-5 text-emerald" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-ink dark:text-foreground">
                            {cat.name}
                          </div>
                          <div className="mt-1 text-xs text-muted">
                            <span className="font-semibold">{cat.sector}</span>{" "}
                            • {cat.period} •{" "}
                            <span className="font-semibold">{cat.volumeLabel}</span>
                          </div>
                          <div className="mt-1 text-xs text-muted">
                            Market signal:{" "}
                            <span className="font-semibold">{cat.signal}</span>
                          </div>
                        </div>
                      </div>

                      <div
                        className={[
                          "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold",
                          scoreTone(cat.marketPotential),
                        ].join(" ")}
                        aria-label={`Market potential score: ${cat.marketPotential} out of 100`}
                      >
                        {cat.marketPotential}/100
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold uppercase tracking-[0.16em] text-muted">
                          Market Potential
                        </span>
                        <span className="text-muted">{cat.marketPotential}%</span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald to-gold"
                          style={{ width: `${cat.marketPotential}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                        Key Export Markets
                      </div>
                      <ul className="mt-2 space-y-1.5 text-sm text-muted">
                        {cat.keyMarkets.map((mkt) => (
                          <li key={mkt} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                            {mkt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Trade Map */}
        <div className="lg:col-span-5">
          <Card className="p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-ink dark:text-foreground">
                  Trade Map
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Placeholder for an interactive map of global trade routes from
                  Nigerian ports.
                </p>
              </div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 ring-1 ring-gold/30">
                <MapPinned className="h-5 w-5 text-gold" />
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-[var(--radius-xl)] ring-1 ring-black/5 dark:ring-white/10">
              <div className="relative aspect-[16/10] bg-[radial-gradient(ellipse_at_top,rgba(0,103,71,0.14),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.16),transparent_55%)]">
                {/* Simple “route” strokes */}
                <div className="absolute inset-0">
                  <div className="absolute left-[14%] top-[58%] h-[2px] w-[72%] rounded-full bg-emerald/40" />
                  <div className="absolute left-[18%] top-[40%] h-[2px] w-[62%] rounded-full bg-gold/35" />
                  <div className="absolute left-[28%] top-[70%] h-[2px] w-[56%] rounded-full bg-emerald/30" />
                  <div className="absolute left-[20%] top-[52%] h-2 w-2 rounded-full bg-emerald ring-4 ring-emerald/20" />
                  <div className="absolute left-[27%] top-[62%] h-2 w-2 rounded-full bg-emerald ring-4 ring-emerald/20" />
                  <div className="absolute left-[31%] top-[50%] h-2 w-2 rounded-full bg-emerald ring-4 ring-emerald/20" />
                  <div className="absolute right-[18%] top-[40%] h-2 w-2 rounded-full bg-gold ring-4 ring-gold/20" />
                  <div className="absolute right-[14%] top-[58%] h-2 w-2 rounded-full bg-gold ring-4 ring-gold/20" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 bg-white/70 p-4 backdrop-blur ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-ink dark:text-foreground">
                      <Ship className="h-4 w-4 text-emerald" />
                      Nigerian ports
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      Coming soon: interactive routes
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["Lagos", "Onne", "Calabar"].map((port) => (
                      <span
                        key={port}
                        className="rounded-full bg-emerald/10 px-3 py-1 text-xs font-semibold text-emerald ring-1 ring-emerald/20"
                      >
                        {port}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* World-Class Infrastructure */}
        <div className="lg:col-span-12">
          <Card className="overflow-hidden p-0">
            <div className="relative aspect-[21/9] min-h-[260px]">
              <Image
                src="/images/shipping terminal.png"
                alt="World-class port infrastructure in Nigeria"
                fill
                priority
                sizes="(min-width: 1024px) 72rem, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,103,71,0.25),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.22),transparent_60%)]" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-gold/40 backdrop-blur">
                      <Ship className="h-3.5 w-3.5 text-gold" />
                      World-Class Infrastructure
                    </div>
                    <h3 className="mt-3 text-pretty text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      Ports built for global trade velocity
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-white/85">
                      Nigeria’s maritime gateways support scale, reliability, and
                      faster time-to-market across key export corridors.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "Apapa Port (Lagos)",
                      "Onne Port (Rivers)",
                      "Lekki Deep Sea Port (Lagos)",
                    ].map((port) => (
                      <span
                        key={port}
                        className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur"
                      >
                        <MapPin className="h-3.5 w-3.5 text-emerald-200" />
                        {port}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Incentives Table */}
        <div className="lg:col-span-12">
          <Card className="p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-ink dark:text-foreground">
                  Export Incentives
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  A simplified view of common incentives that can improve your
                  export economics.
                </p>
              </div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20">
                <BadgePercent className="h-5 w-5 text-emerald" />
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-[var(--radius-xl)] ring-1 ring-black/5 dark:ring-white/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/70 text-xs uppercase tracking-[0.16em] text-muted dark:bg-white/[0.03]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Incentive</th>
                    <th className="px-4 py-3 font-semibold">Benefit</th>
                    <th className="px-4 py-3 font-semibold">Who it supports</th>
                  </tr>
                </thead>
                <tbody>
                  {incentives.map((row) => (
                    <tr
                      key={row.name}
                      className="border-t border-black/5 align-top dark:border-white/10"
                    >
                      <td className="px-4 py-4">
                        <div className="font-semibold text-ink dark:text-foreground">
                          {row.name}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-muted">{row.benefit}</td>
                      <td className="px-4 py-4 text-muted">{row.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 text-xs text-muted">
              Note: Incentive eligibility and documentation requirements vary by
              program and exporter profile.
            </div>
          </Card>
        </div>

        {/* CTA */}
        <div className="lg:col-span-12">
          <Card className="p-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1.5 text-xs font-semibold text-ink ring-1 ring-gold/30">
                  <Globe className="h-3.5 w-3.5 text-gold" />
                  Connect with Export Hubs
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink dark:text-foreground">
                  Activate your export plan — with the right introductions
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  Share your product, target market, and timeline. We’ll guide
                  you toward the most aligned export hub pathway, incentives
                  checklist, and compliance starting point.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      Typical response
                    </div>
                    <div className="mt-1 text-sm font-semibold text-ink dark:text-foreground">
                      Within 24 hours
                    </div>
                  </div>
                  <div className="rounded-xl bg-emerald/5 p-4 ring-1 ring-emerald/10">
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      Focus areas
                    </div>
                    <div className="mt-1 text-sm font-semibold text-ink dark:text-foreground">
                      Documentation • Logistics • Buyer readiness
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[var(--radius-xl)] bg-white/70 p-6 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                <TradeContactForm />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Container>
  );
}

