import ServicePageLayout from "@/components/ServicePageLayout";
import { Ban, ShoppingBag, BookOpen, Building, Leaf, RefreshCw } from "lucide-react";
import { Helmet } from "react-helmet-async";
import heroImage from "@/assets/plastic-reduction.jpg";

export default function PlasticReduction() {
  return (
    <>
      <Helmet>
        <title>Single-Use Plastic Reduction Initiative - VenyaX Bhoomi</title>
        <meta name="description" content="VenyaX Bhoomi's plastic reduction initiative helps organizations eliminate single-use plastics through audits, alternatives, policy development, and behavior change programs." />
      </Helmet>
      <ServicePageLayout
        title="Single-Use Plastic Reduction Initiative"
        subtitle="Zero Plastic Mission"
        description="Leading the transition to a plastic-free future. Our comprehensive single-use plastic reduction program helps organizations, institutions, and communities eliminate disposable plastics through audits, sustainable alternatives, policy development, and behavior change campaigns."
        icon={Ban}
        heroImage={heroImage}
        features={[
          {
            title: "Plastic Audits",
            description: "Comprehensive assessment of plastic consumption patterns in organizations to identify reduction opportunities and set actionable targets.",
            icon: RefreshCw
          },
          {
            title: "Alternative Solutions",
            description: "Sourcing and implementing sustainable alternatives to single-use plastics including biodegradable packaging, reusable containers, and eco-friendly products.",
            icon: Leaf
          },
          {
            title: "Corporate Programs",
            description: "Helping businesses transition to plastic-free operations, cafeterias, and events with customized implementation roadmaps.",
            icon: Building
          },
          {
            title: "Awareness Campaigns",
            description: "Running engaging awareness programs to change behavior and build lasting habits around plastic-free living.",
            icon: BookOpen
          },
          {
            title: "Retail Partnerships",
            description: "Partnering with retailers to promote reusable bags, containers, and refill stations for everyday products.",
            icon: ShoppingBag
          },
          {
            title: "Policy Advocacy",
            description: "Supporting institutions in developing and implementing plastic-free policies and guidelines.",
            icon: Ban
          }
        ]}
        stats={[
          { value: "500+", label: "Organizations Helped" },
          { value: "2M+", label: "Plastic Items Avoided" },
          { value: "100+", label: "Plastic-Free Events" },
          { value: "50,000+", label: "People Trained" }
        ]}
        process={[
          {
            step: 1,
            title: "Baseline Assessment",
            description: "Conducting detailed plastic audits to understand current consumption, identify major sources, and quantify reduction potential."
          },
          {
            step: 2,
            title: "Strategy Development",
            description: "Creating customized plastic reduction roadmaps with phased elimination targets, alternative sourcing, and implementation timelines."
          },
          {
            step: 3,
            title: "Alternative Implementation",
            description: "Introducing sustainable alternatives, setting up reusable systems, and training staff on new practices."
          },
          {
            step: 4,
            title: "Behavior Change",
            description: "Running awareness campaigns, workshops, and engagement activities to build lasting plastic-free habits."
          },
          {
            step: 5,
            title: "Monitoring & Certification",
            description: "Tracking plastic reduction progress, providing impact reports, and certifying plastic-free achievements."
          }
        ]}
        benefits={[
          "Significantly reduce organizational plastic footprint",
          "Meet regulatory compliance for plastic ban requirements",
          "Enhance brand reputation as an environmentally responsible organization",
          "Reduce waste management costs through reusable systems",
          "Engage employees and stakeholders in sustainability journey",
          "Contribute to reducing plastic pollution in oceans and landfills"
        ]}
        ctaText="Go Plastic-Free"
      />
    </>
  );
}
