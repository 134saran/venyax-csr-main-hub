import ServicePageLayout from "@/components/ServicePageLayout";
import { TreePine, MapPin, Leaf, Wind, Building, Users } from "lucide-react";
import { Helmet } from "react-helmet-async";
import heroImage from "@/assets/urban-tree.jpg";

export default function UrbanTreePlantation() {
  return (
    <>
      <Helmet>
        <title>Urban Tree Plantation - VenyaX Bhoomi</title>
        <meta name="description" content="VenyaX Bhoomi's Urban Tree Plantation program creates green corridors in cities, improving air quality and urban biodiversity through strategic tree planting initiatives." />
      </Helmet>
      <ServicePageLayout
        title="Urban Tree Plantation"
        subtitle="Green Cities Initiative"
        description="Transform urban landscapes into thriving green ecosystems. Our comprehensive urban tree plantation program focuses on creating sustainable green corridors, improving air quality, and enhancing biodiversity in metropolitan areas across India."
        icon={TreePine}
        heroImage={heroImage}
        features={[
          {
            title: "Strategic Site Selection",
            description: "We identify optimal locations for tree plantation based on urban heat island mapping, air quality data, and community needs to maximize environmental impact.",
            icon: MapPin
          },
          {
            title: "Native Species Focus",
            description: "Prioritizing indigenous tree species that thrive in local conditions, support native wildlife, and require minimal maintenance for long-term sustainability.",
            icon: Leaf
          },
          {
            title: "Air Quality Improvement",
            description: "Targeting high-pollution zones with trees known for their air-purifying capabilities, directly addressing urban air quality challenges.",
            icon: Wind
          },
          {
            title: "Corporate Campus Greening",
            description: "Partnering with businesses to transform corporate campuses into green havens, enhancing employee wellbeing and corporate sustainability goals.",
            icon: Building
          },
          {
            title: "Community Engagement",
            description: "Involving local communities in plantation drives, creating environmental awareness and ensuring long-term care of planted trees.",
            icon: Users
          },
          {
            title: "Long-term Monitoring",
            description: "Comprehensive 3-year maintenance and monitoring program ensuring high survival rates and healthy growth of all planted trees.",
            icon: TreePine
          }
        ]}
        stats={[
          { value: "150,000+", label: "Trees Planted" },
          { value: "45+", label: "Cities Covered" },
          { value: "92%", label: "Survival Rate" },
          { value: "500+", label: "Corporate Partners" }
        ]}
        process={[
          {
            step: 1,
            title: "Site Assessment",
            description: "Our team conducts thorough assessments of potential plantation sites, analyzing soil quality, water availability, and environmental conditions."
          },
          {
            step: 2,
            title: "Species Selection",
            description: "Based on the assessment, we select the most suitable native tree species that will thrive in the specific urban environment."
          },
          {
            step: 3,
            title: "Community Mobilization",
            description: "We engage local communities, schools, and corporate volunteers to participate in plantation activities, fostering ownership and care."
          },
          {
            step: 4,
            title: "Plantation Drive",
            description: "Organized plantation events with proper techniques ensuring optimal spacing, depth, and initial care for each sapling."
          },
          {
            step: 5,
            title: "Maintenance & Monitoring",
            description: "Regular watering, mulching, and protection for the first 3 years, with digital monitoring of tree health and growth."
          }
        ]}
        benefits={[
          "Reduce urban heat island effect by up to 5°C in planted areas",
          "Improve air quality index (AQI) through natural air filtration",
          "Create habitats for urban wildlife and increase biodiversity",
          "Enhance property values in surrounding areas",
          "Contribute to carbon offset goals with verified carbon credits",
          "Boost employee engagement through participation in CSR activities"
        ]}
      />
    </>
  );
}
