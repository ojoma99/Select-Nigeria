import type { Metadata } from "next";
import { NigeriaMap } from "@/components/NigeriaMap";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Nigeria Investment Map",
  description:
    "Interactive map of Nigeria showing investment opportunities, land availability, and key statistics for each state.",
};

export default function MapPage() {
  return (
    <Container className="py-14">
      <SectionHeading
        eyebrow="Investment Map"
        title="Explore Nigeria by State"
        description="Click on any state to discover investment opportunities, land availability, major industries, and key infrastructure in each region."
      />

      <div className="mt-10">
        <NigeriaMap />
      </div>
    </Container>
  );
}
