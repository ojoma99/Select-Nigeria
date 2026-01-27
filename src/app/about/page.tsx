import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Card } from "@/components/Card";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Select Nigeria and our mission to promote investment in Nigeria.",
};

export default function AboutPage() {
  return (
    <Container className="py-14">
      <SectionHeading
        eyebrow="About Us"
        title="Select Nigeria"
        description="A professional investment promotion platform showcasing Nigeria's priority sectors, policy updates, and investor resources."
      />

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Card className="p-8">
          <h3 className="text-lg font-semibold tracking-tight text-ink dark:text-foreground">
            Our Mission
          </h3>
          <p className="mt-4 text-sm leading-7 text-muted">
            To provide institutional investors, operators, and diaspora capital with
            a high-trust, data-informed entry point into Nigeria's priority investment
            sectors.
          </p>
        </Card>

        <Card className="p-8">
          <h3 className="text-lg font-semibold tracking-tight text-ink dark:text-foreground">
            What We Offer
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
              Comprehensive sector guides and investment opportunities
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
              Real-time news aggregation and market sentiment analysis
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
              Interactive state-by-state investment mapping
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
              Regulatory roadmap and tax incentive information
            </li>
          </ul>
        </Card>
      </div>
    </Container>
  );
}
