import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Contact an Advisor",
  description:
    "Get in touch with our investment advisors for guidance on licensing, incentives, and partnerships in Nigeria.",
};

export default function ContactPage() {
  return (
    <Container className="py-14">
      <SectionHeading
        eyebrow="Get in touch"
        title="Contact an Advisor"
        description="Connect with our investment advisors for personalized guidance on licensing, incentives, partnerships, and navigating Nigeria's investment landscape."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {/* Advisor Card */}
        <Card className="p-8">
          <div className="flex flex-col items-center text-center sm:flex-row sm:text-left">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl ring-2 ring-emerald/20">
              <Image
                src="/images/Bamituni.png"
                alt="Bamituni Abamu"
                fill
                className="object-cover object-top"
                style={{ objectPosition: "center 20%" }}
                sizes="96px"
              />
            </div>
            <div className="mt-4 sm:ml-6 sm:mt-0">
              <h3 className="text-xl font-semibold tracking-tight text-ink dark:text-foreground">
                Bamituni Abamu
              </h3>
              <p className="mt-1 text-sm text-muted">Investment Advisor</p>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href="tel:+23415259403258"
                  className="group flex items-center gap-3 text-sm text-ink/80 transition hover:text-emerald dark:text-foreground/80"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20 transition group-hover:bg-emerald/15">
                    <Phone className="h-5 w-5 text-emerald" />
                  </div>
                  <span>0152 59403258</span>
                </a>
                <a
                  href="mailto:bamituniabamu@gmail.com"
                  className="group flex items-center gap-3 text-sm text-ink/80 transition hover:text-emerald dark:text-foreground/80"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20 transition group-hover:bg-emerald/15">
                    <Mail className="h-5 w-5 text-emerald" />
                  </div>
                  <span>bamituniabamu@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-emerald/5 p-6 ring-1 ring-emerald/10">
            <h4 className="text-sm font-semibold text-ink dark:text-foreground">
              How I can help
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                Advisory introductions to key stakeholders
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                Path-to-licensing guidance and documentation
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                Incentives eligibility and application support
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                Partnership and local content requirements
              </li>
            </ul>
          </div>
        </Card>

        {/* Contact Form / Additional Info */}
        <div className="space-y-6">
          <Card className="p-8">
            <h3 className="text-lg font-semibold tracking-tight text-ink dark:text-foreground">
              Schedule a consultation
            </h3>
            <p className="mt-2 text-sm leading-7 text-muted">
              Reach out to discuss your investment plans, ask questions about
              specific sectors, or request detailed information about opportunities
              in Nigeria.
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Response time
                </div>
                <div className="mt-1 text-sm font-semibold text-ink dark:text-foreground">
                  Within 24 hours
                </div>
              </div>

              <div className="rounded-xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Consultation format
                </div>
                <div className="mt-1 text-sm font-semibold text-ink dark:text-foreground">
                  Video call, phone, or in-person
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink
                href="tel:+23415259403258"
                variant="primary"
                className="w-full"
              >
                Call Now <Phone className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink
                href="mailto:bamituniabamu@gmail.com"
                variant="ghost"
                className="w-full"
              >
                Send Email <Mail className="h-4 w-4" />
              </ButtonLink>
            </div>
          </Card>

          <Card className="p-6">
            <h4 className="text-sm font-semibold text-ink dark:text-foreground">
              Quick links
            </h4>
            <div className="mt-4 flex flex-col gap-2">
              <ButtonLink href="/sectors" variant="ghost" className="w-full justify-start">
                Explore Sectors <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/news" variant="ghost" className="w-full justify-start">
                Read Latest News <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/toolkit" variant="ghost" className="w-full justify-start">
                Investor Toolkit <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </Card>
        </div>
      </div>
    </Container>
  );
}
