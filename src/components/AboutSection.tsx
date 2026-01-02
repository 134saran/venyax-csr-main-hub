import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import plantingImg from "@/assets/planting.jpg";
import communityImg from "@/assets/community-project.jpg";
import upcomingImg from "@/assets/up.jpg";


export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={plantingImg}
                    alt="Hands planting a sapling"
                    className="w-full h-48 lg:h-64 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="bg-primary rounded-2xl p-6 text-primary-foreground">
                  <p className="font-display text-3xl font-bold">15+</p>
                  <p className="text-primary-foreground/80 text-sm">Years of Impact</p>
                </div>
              </div>
              <div className="pt-8">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={communityImg}
                    alt="Community tree plantation project"
                    className="w-full h-64 lg:h-80 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-secondary/20 rounded-full blur-2xl" />
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              About VenyaX Bhoomi
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Building Sustainable Solutions for a{" "}
              <span className="text-primary">Better Tomorrow</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              VenyaX Bhoomi is a purpose-driven startup focused on delivering practical, sustainable solutions that create real value for businesses, communities, and the environment. We work closely with organizations, partners, and local stakeholders to design and implement impactful initiatives that support long-term growth and responsible development across India.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
Our approach combines innovation, accountability, and collaboration. By integrating environmental responsibility with community engagement, we help organizations turn sustainability goals into measurable outcomes. At VenyaX Bhoomi, we believe that meaningful progress is achieved when business growth and social responsibility move forward together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="default" size="lg">
                Learn Our Story
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg">
                View Annual Report
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <section className="py-20 lg:py-28 bg-background">
  <div className="container mx-auto px-6">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="grid lg:grid-cols-2 gap-10 items-center rounded-3xl overflow-hidden bg-muted"
    >
      {/* Image Side */}
      <div className="relative h-72 sm:h-96 lg:h-full">
        <img
          src={upcomingImg}
          alt="Upcoming sustainability projects"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content Side */}
      <div className="p-8 lg:p-12">
        <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
          Upcoming Projects
        </h3>

        <p className="text-muted-foreground text-lg leading-relaxed">
          Waste, by nature, is a powerful resource capable of generating new life
          and energy. Until now, much of this potential has remained untapped.
        </p>

        <p className="text-muted-foreground text-lg mt-4 leading-relaxed">
          With VenyaX Bhoomi’s dedicated innovation and research-driven approach,
          we are developing technologies and solutions to transform waste into
          valuable resources. Through these upcoming projects, we aim to drive
          scalable impact and accelerate the transition toward a more sustainable
          future.
        </p>
      </div>
    </motion.div>
  </div>
</section>

    </section>

    
  );
}
