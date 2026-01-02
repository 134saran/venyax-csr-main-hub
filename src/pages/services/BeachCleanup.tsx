import ServicePageLayout from "@/components/ServicePageLayout";
import { Waves, Trash2, Users, Calendar, Award, MapPin } from "lucide-react";
import { Helmet } from "react-helmet-async";
import heroImage from "@/assets/beach-cleanup.jpg";

export default function BeachCleanup() {
  return (
    <>
      <Helmet>
        <title>Beach & Coastal Cleanup Program - VenyaX Bhoomi</title>
        <meta name="description" content="VenyaX Bhoomi's beach cleanup program mobilizes volunteers to remove plastic and debris from coastlines, protecting marine ecosystems and coastal communities." />
      </Helmet>
      <ServicePageLayout
        title="Beach & Coastal Cleanup Program"
        subtitle="Clean Shores Initiative"
        description="Restoring the beauty of our coastlines one beach at a time. Our comprehensive beach cleanup program mobilizes communities, corporate volunteers, and local organizations to remove plastic waste and debris, protecting marine life and preserving coastal ecosystems."
        icon={Waves}
        heroImage={heroImage}
        features={[
          {
            title: "Regular Cleanup Drives",
            description: "Organizing weekly and monthly beach cleanup events at priority coastal locations, engaging thousands of volunteers throughout the year.",
            icon: Calendar
          },
          {
            title: "Corporate Beach Adoption",
            description: "Partner with businesses to adopt specific beaches for ongoing maintenance, creating long-term commitment to coastal conservation.",
            icon: Award
          },
          {
            title: "Volunteer Mobilization",
            description: "Building a network of trained volunteers and community leaders who champion beach conservation in their localities.",
            icon: Users
          },
          {
            title: "Waste Audit & Tracking",
            description: "Documenting and analyzing collected waste to identify pollution sources and inform advocacy for policy changes.",
            icon: Trash2
          },
          {
            title: "Coastal Zone Mapping",
            description: "Identifying and prioritizing cleanup locations based on pollution levels, ecological sensitivity, and community impact.",
            icon: MapPin
          },
          {
            title: "Marine Debris Research",
            description: "Contributing to scientific research on marine debris patterns, sources, and impacts on coastal ecosystems.",
            icon: Waves
          }
        ]}
        stats={[
          { value: "300+", label: "Cleanups Organized" },
          { value: "150+", label: "Beaches Cleaned" },
          { value: "50,000+", label: "Volunteers Engaged" },
          { value: "200+", label: "Tons Collected" }
        ]}
        process={[
          {
            step: 1,
            title: "Beach Assessment",
            description: "Surveying coastal areas to identify pollution hotspots, assess waste types, and plan targeted cleanup strategies."
          },
          {
            step: 2,
            title: "Volunteer Recruitment",
            description: "Engaging corporate groups, student organizations, local communities, and individual volunteers for cleanup events."
          },
          {
            step: 3,
            title: "Cleanup Execution",
            description: "Organized cleanup drives with proper safety equipment, waste bags, and trained coordinators ensuring efficient operations."
          },
          {
            step: 4,
            title: "Waste Processing",
            description: "Segregating collected waste for recycling, documenting findings, and ensuring proper disposal of non-recyclables."
          },
          {
            step: 5,
            title: "Impact Reporting",
            description: "Providing detailed reports with waste composition data, volunteer hours, and environmental impact metrics."
          }
        ]}
        benefits={[
          "Restore beach aesthetics and support coastal tourism",
          "Prevent marine life entanglement and ingestion of debris",
          "Engage employees in meaningful CSR activities",
          "Generate data for marine pollution research and advocacy",
          "Build community awareness about coastal conservation",
          "Create lasting partnerships with local communities"
        ]}
        ctaText="Join a Cleanup"
      />
    </>
  );
}
