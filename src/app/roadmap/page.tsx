import type { Metadata } from "next";
import { InvestorRoadmapForm } from "@/components/InvestorRoadmapForm";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Investor Roadmap",
  description:
    "Create your personalized investment roadmap with regulatory requirements and tax breaks for your chosen sector in Nigeria.",
};

export default function RoadmapPage() {
  return (
    <Container className="py-14">
      <SectionHeading
        eyebrow="Investment Guide"
        title="Investor Roadmap"
        description="Navigate the investment process step-by-step. Select your sector to see regulatory requirements, available tax breaks, and key contacts."
      />

      <div className="mt-10">
        <InvestorRoadmapForm />
      </div>
    </Container>
  );
}
