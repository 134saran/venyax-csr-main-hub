import ServicePageLayout from "@/components/ServicePageLayout";
import { Recycle, Truck, Factory, Package, BarChart3, Users } from "lucide-react";
import { Helmet } from "react-helmet-async";
import heroImage from "@/assets/plastic-recycling.jpg";

export default function PlasticRecycling() {
  return (
    <>
      <Helmet>
        <title>Plastic Collection & Recycling - VenyaX Bhoomi</title>
        <meta name="description" content="VenyaX Bhoomi's plastic collection and recycling program diverts plastic waste from landfills and oceans, creating a circular economy and supporting waste worker livelihoods." />
      </Helmet>
      <ServicePageLayout
        title="Plastic Collection & Recycling"
        subtitle="Circular Economy Initiative"
        description="Turning plastic waste into valuable resources. Our end-to-end plastic collection and recycling program diverts waste from landfills and oceans, creates employment opportunities, and transforms plastic into reusable materials for a sustainable circular economy."
        icon={Recycle}
        heroImage={heroImage}
        features={[
          {
            title: "Collection Networks",
            description: "Establishing community-based plastic collection points, door-to-door collection services, and partnerships with waste workers for efficient plastic recovery.",
            icon: Truck
          },
          {
            title: "Recycling Infrastructure",
            description: "Setting up and supporting plastic recycling facilities with modern technology for processing various types of plastic waste.",
            icon: Factory
          },
          {
            title: "Product Development",
            description: "Creating value-added products from recycled plastic including construction materials, furniture, and packaging solutions.",
            icon: Package
          },
          {
            title: "EPR Compliance",
            description: "Helping brands meet Extended Producer Responsibility obligations through certified plastic waste collection and recycling services.",
            icon: BarChart3
          },
          {
            title: "Waste Worker Support",
            description: "Formalizing informal waste workers, providing safety equipment, fair wages, and social security benefits.",
            icon: Users
          },
          {
            title: "Plastic Credits",
            description: "Generating verified plastic credits for every kg of plastic collected and recycled, enabling corporate plastic neutrality goals.",
            icon: Recycle
          }
        ]}
        stats={[
          { value: "1,000+", label: "Tons Recycled" },
          { value: "5,000+", label: "Waste Workers" },
          { value: "100+", label: "Collection Centers" },
          { value: "85%", label: "Recycling Rate" }
        ]}
        process={[
          {
            step: 1,
            title: "Collection Setup",
            description: "Establishing collection infrastructure including drop-off points, aggregation centers, and partnerships with waste workers and communities."
          },
          {
            step: 2,
            title: "Segregation",
            description: "Sorting collected plastic by type (PET, HDPE, LDPE, PP, etc.) for optimal recycling and value recovery."
          },
          {
            step: 3,
            title: "Processing",
            description: "Cleaning, shredding, and processing segregated plastic into raw materials suitable for manufacturing."
          },
          {
            step: 4,
            title: "Manufacturing",
            description: "Converting recycled plastic into new products like pavers, tiles, furniture, or raw pellets for industrial use."
          },
          {
            step: 5,
            title: "Certification & Reporting",
            description: "Providing verified certificates for plastic credits, EPR compliance documentation, and impact reports."
          }
        ]}
        benefits={[
          "Divert plastic waste from landfills and water bodies",
          "Achieve plastic neutrality with verified plastic credits",
          "Meet EPR compliance requirements effectively",
          "Support waste worker livelihoods and formalization",
          "Reduce virgin plastic consumption through recycled materials",
          "Create measurable environmental and social impact"
        ]}
        ctaText="Start Recycling"
      />
    </>
  );
}
