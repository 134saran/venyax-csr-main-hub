import ServicePageLayout from "@/components/ServicePageLayout";
import { Waves, Trash2, Fish, Anchor, Ship, Droplets } from "lucide-react";
import { Helmet } from "react-helmet-async";
import heroImage from "@/assets/water-cleanup.jpg";

export default function WaterBodyCleanup() {
  return (
    <>
      <Helmet>
        <title>Ocean, Lake & River Waste Removal - VenyaX Bhoomi</title>
        <meta name="description" content="VenyaX Bhoomi conducts comprehensive water body cleanup operations to remove waste from oceans, lakes, and rivers, protecting aquatic ecosystems and marine life." />
      </Helmet>
      <ServicePageLayout
        title="Ocean, Lake & River Waste Removal"
        subtitle="Blue Waters Initiative"
        description="Restoring the health of our precious water bodies. Our comprehensive cleanup operations remove plastic, debris, and pollutants from oceans, lakes, and rivers, protecting aquatic ecosystems and the countless species that depend on them."
        icon={Waves}
        heroImage={heroImage}
        features={[
          {
            title: "Ocean Cleanup Operations",
            description: "Deploying specialized equipment and trained teams to remove floating debris, ghost nets, and plastic waste from coastal and offshore waters.",
            icon: Anchor
          },
          {
            title: "Lake Restoration",
            description: "Comprehensive lake cleanup including surface debris removal, invasive species management, and shoreline restoration activities.",
            icon: Droplets
          },
          {
            title: "River Cleanup Drives",
            description: "Organized river cleaning campaigns targeting waste accumulation points, industrial discharge areas, and urban river stretches.",
            icon: Waves
          },
          {
            title: "Marine Life Protection",
            description: "Removing fishing nets, plastic debris, and other hazards that threaten marine life including turtles, dolphins, and fish populations.",
            icon: Fish
          },
          {
            title: "Waste Segregation",
            description: "All collected waste is properly segregated for recycling, ensuring maximum resource recovery and minimal landfill disposal.",
            icon: Trash2
          },
          {
            title: "Fleet Operations",
            description: "Maintaining a fleet of cleanup boats and equipment for efficient and large-scale water body restoration operations.",
            icon: Ship
          }
        ]}
        stats={[
          { value: "500+", label: "Tons Waste Removed" },
          { value: "75", label: "Water Bodies Cleaned" },
          { value: "200km", label: "Coastline Covered" },
          { value: "10,000+", label: "Volunteers Engaged" }
        ]}
        process={[
          {
            step: 1,
            title: "Water Body Survey",
            description: "Comprehensive assessment of pollution levels, waste accumulation patterns, and ecological impact in target water bodies."
          },
          {
            step: 2,
            title: "Equipment Deployment",
            description: "Setting up cleanup boats, floating barriers, and collection systems based on the specific needs of each water body."
          },
          {
            step: 3,
            title: "Cleanup Operations",
            description: "Systematic removal of surface debris, submerged waste, and shoreline garbage by trained teams and volunteers."
          },
          {
            step: 4,
            title: "Waste Processing",
            description: "Sorting collected materials for recycling, proper disposal of hazardous waste, and documentation of waste composition."
          },
          {
            step: 5,
            title: "Ecosystem Monitoring",
            description: "Post-cleanup water quality testing and biodiversity assessment to measure the impact of restoration efforts."
          }
        ]}
        benefits={[
          "Restore natural beauty and recreational value of water bodies",
          "Protect marine and aquatic species from plastic pollution",
          "Improve water quality for communities dependent on these resources",
          "Prevent waste from entering the food chain through fish and seafood",
          "Generate recycling revenue from collected plastic waste",
          "Create awareness about water pollution and its impacts"
        ]}
        ctaText="Clean Our Waters"
      />
    </>
  );
}
