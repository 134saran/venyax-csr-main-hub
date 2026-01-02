import { motion } from "framer-motion";
import {
  TreePine,
  Droplet,
  Sun,
  Users,
  BookOpen,
  Leaf,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: TreePine,
    title: "Afforestation & Biodiversity",
    description:
      "Large-scale tree plantation drives and biodiversity conservation programs to restore ecosystems and combat climate change.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Droplet,
    title: "Water Conservation",
    description:
      "Watershed management, rainwater harvesting, and water body restoration to ensure sustainable water access for communities.",
    color: "bg-accent/20 text-accent-foreground",
  },
  {
    icon: Sun,
    title: "Clean Energy Solutions",
    description:
      "Solar power installations, clean cooking solutions, and energy efficiency programs for rural communities.",
    color: "bg-secondary/20 text-secondary",
  },
  {
    icon: Users,
    title: "Livelihood Development",
    description:
      "Skill training, women empowerment, and sustainable livelihood programs to uplift marginalized communities.",
    color: "bg-earth-leaf/20 text-earth-leaf",
  },
  {
    icon: BookOpen,
    title: "Education & Awareness",
    description:
      "Environmental education, digital literacy, and awareness campaigns to build sustainable mindsets.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Leaf,
    title: "Sustainable Agriculture",
    description:
      "Organic farming training, soil health programs, and sustainable agricultural practices for farmers.",
    color: "bg-secondary/20 text-secondary",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Our Focus Areas
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Comprehensive <span className="text-primary">CSR Solutions</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We offer end-to-end CSR services designed to create maximum impact while
            meeting regulatory requirements and sustainability goals.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full bg-card rounded-2xl p-6 lg:p-8 border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div
                  className={`inline-flex p-3 rounded-xl ${service.color} mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center text-primary font-medium text-sm hover:gap-2 transition-all duration-300 group-hover:underline"
                >
                  Learn More
                  <ArrowRight className="ml-1 w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Button variant="default" size="lg">
            View All Services
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
