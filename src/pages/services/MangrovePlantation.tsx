import ServicePageLayout from "@/components/ServicePageLayout";
import { TreePine, Waves, Shield, Fish, Leaf, MapPin } from "lucide-react";
import { Helmet } from "react-helmet-async";
import heroImage from "@/assets/mangrove.jpg";

export default function MangrovePlantation() {
  return (
    <>
      <Helmet>
        <title>Mangrove Plantation & Coastal Green Belt - VenyaX Bhoomi</title>
        <meta name="description" content="VenyaX Bhoomi's mangrove plantation program creates coastal green belts, protecting shorelines from erosion, supporting marine biodiversity, and sequestering carbon." />
      </Helmet>
      <ServicePageLayout
        title="Mangrove Plantation & Coastal Green Belt Program"
        subtitle="Coastal Protection Initiative"
        description="Building nature's first line of defense against climate change. Our mangrove plantation program creates vital coastal green belts that protect shorelines, nurture marine life, sequester carbon, and support coastal communities' livelihoods."
        icon={TreePine}
        heroImage={heroImage}
        features={[
          {
            title: "Mangrove Restoration",
            description: "Planting and restoring mangrove forests in degraded coastal areas using proven techniques and native mangrove species.",
            icon: TreePine
          },
          {
            title: "Coastal Protection",
            description: "Creating natural barriers against storm surges, cyclones, and coastal erosion that protect communities and infrastructure.",
            icon: Shield
          },
          {
            title: "Marine Nurseries",
            description: "Establishing mangrove ecosystems that serve as breeding grounds and nurseries for fish, crabs, and other marine species.",
            icon: Fish
          },
          {
            title: "Carbon Sequestration",
            description: "Mangroves capture up to 5x more carbon than terrestrial forests, making them powerful tools for climate mitigation.",
            icon: Leaf
          },
          {
            title: "Tidal Zone Management",
            description: "Scientific approach to planting in appropriate tidal zones ensuring maximum survival and ecosystem functionality.",
            icon: Waves
          },
          {
            title: "Site Mapping",
            description: "Using satellite imagery and GIS mapping to identify optimal plantation sites and monitor growth over time.",
            icon: MapPin
          }
        ]}
        stats={[
          { value: "100,000+", label: "Mangroves Planted" },
          { value: "500+", label: "Hectares Restored" },
          { value: "15", label: "Coastal Districts" },
          { value: "5x", label: "Carbon Capture Rate" }
        ]}
        process={[
          {
            step: 1,
            title: "Coastal Survey",
            description: "Detailed assessment of coastal areas including tidal patterns, soil conditions, existing vegetation, and community needs."
          },
          {
            step: 2,
            title: "Nursery Development",
            description: "Establishing mangrove nurseries to grow propagules and saplings suitable for the specific coastal environment."
          },
          {
            step: 3,
            title: "Community Training",
            description: "Training local fishing communities in mangrove plantation techniques, creating stakeholders in conservation efforts."
          },
          {
            step: 4,
            title: "Plantation Activities",
            description: "Strategic planting of mangroves in identified zones during optimal seasons for maximum survival rates."
          },
          {
            step: 5,
            title: "Long-term Monitoring",
            description: "Regular monitoring of planted areas, biodiversity surveys, and carbon sequestration measurement for impact verification."
          }
        ]}
        benefits={[
          "Protect coastal communities from cyclones and storm surges",
          "Create sustainable livelihoods through mangrove-based fishing",
          "Achieve significant carbon offset through blue carbon credits",
          "Restore critical marine biodiversity and fish nurseries",
          "Prevent coastal erosion and land loss",
          "Support SDG 14 (Life Below Water) and SDG 13 (Climate Action)"
        ]}
        ctaText="Protect Our Coasts"
      />
    </>
  );
}
