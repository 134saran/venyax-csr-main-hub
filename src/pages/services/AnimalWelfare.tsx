import ServicePageLayout from "@/components/ServicePageLayout";
import { Heart, Home, Stethoscope, Users, Shield, PawPrint } from "lucide-react";
import { Helmet } from "react-helmet-async";
import heroImage from "@/assets/animal-welfare.jpg";

export default function AnimalWelfare() {
  return (
    <>
      <Helmet>
        <title>Animal Welfare & Shelter Support - VenyaX Bhoomi</title>
        <meta name="description" content="VenyaX Bhoomi supports animal welfare through shelter infrastructure, veterinary care, rescue operations, and adoption programs for stray and abandoned animals." />
      </Helmet>
      <ServicePageLayout
        title="Animal Welfare & Shelter Support"
        subtitle="Compassionate Care Initiative"
        description="Protecting and caring for our voiceless companions. Our comprehensive animal welfare program supports shelters, provides veterinary care, conducts rescue operations, and promotes adoption to give every animal a chance at a better life."
        icon={Heart}
        heroImage={heroImage}
        features={[
          {
            title: "Shelter Infrastructure",
            description: "Building and upgrading animal shelters with proper housing, sanitation, and care facilities to provide safe havens for rescued animals.",
            icon: Home
          },
          {
            title: "Veterinary Care",
            description: "Providing comprehensive medical care including vaccinations, sterilization programs, emergency treatment, and ongoing health monitoring.",
            icon: Stethoscope
          },
          {
            title: "Rescue Operations",
            description: "Swift response teams for rescuing injured, abandoned, or distressed animals from urban and rural areas across the region.",
            icon: Shield
          },
          {
            title: "Adoption Programs",
            description: "Facilitating responsible pet adoption through awareness campaigns, adoption drives, and post-adoption support for new pet parents.",
            icon: Heart
          },
          {
            title: "Community Education",
            description: "Conducting awareness programs about animal welfare, responsible pet ownership, and coexistence with street animals.",
            icon: Users
          },
          {
            title: "Wildlife Protection",
            description: "Supporting wildlife rescue and rehabilitation, working with authorities to protect endangered species and their habitats.",
            icon: PawPrint
          }
        ]}
        stats={[
          { value: "25,000+", label: "Animals Rescued" },
          { value: "15", label: "Shelters Supported" },
          { value: "8,000+", label: "Successful Adoptions" },
          { value: "50,000+", label: "Sterilizations Done" }
        ]}
        process={[
          {
            step: 1,
            title: "Needs Assessment",
            description: "Evaluating shelter needs, local animal population data, and identifying priority areas for intervention and support."
          },
          {
            step: 2,
            title: "Infrastructure Development",
            description: "Constructing or upgrading shelter facilities with proper kennels, cattery, medical rooms, and quarantine areas."
          },
          {
            step: 3,
            title: "Medical Programs",
            description: "Establishing regular vaccination camps, sterilization drives, and emergency medical response protocols."
          },
          {
            step: 4,
            title: "Rescue & Rehabilitation",
            description: "Training rescue teams, establishing helplines, and creating rehabilitation programs for injured or traumatized animals."
          },
          {
            step: 5,
            title: "Adoption & Follow-up",
            description: "Running adoption campaigns, screening potential adopters, and providing post-adoption support and guidance."
          }
        ]}
        benefits={[
          "Reduce stray animal population through humane sterilization programs",
          "Provide medical care to thousands of injured and sick animals",
          "Create safer communities through responsible animal management",
          "Build empathy and compassion through animal welfare education",
          "Support endangered species conservation efforts",
          "Fulfill CSR obligations while making a tangible impact on animal lives"
        ]}
        ctaText="Support Animal Welfare"
      />
    </>
  );
}
