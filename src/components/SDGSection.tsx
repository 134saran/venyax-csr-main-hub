import { motion } from "framer-motion";

const sdgGoals = [
  { number: 1, name: "No Poverty", color: "#E5243B" },
  { number: 2, name: "Zero Hunger", color: "#DDA63A" },
  { number: 3, name: "Good Health", color: "#4C9F38" },
  { number: 4, name: "Quality Education", color: "#C5192D" },
  { number: 6, name: "Clean Water", color: "#26BDE2" },
  { number: 7, name: "Affordable Energy", color: "#FCC30B" },
  { number: 8, name: "Decent Work", color: "#A21942" },
  { number: 11, name: "Sustainable Cities", color: "#FD9D24" },
  { number: 12, name: "Responsible Consumption", color: "#BF8B2E" },
  { number: 13, name: "Climate Action", color: "#3F7E44" },
  { number: 15, name: "Life on Land", color: "#56C02B" },
  { number: 17, name: "Partnerships", color: "#19486A" },
];

export default function SDGSection() {
  return (
    <section id="sdgs" className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            UN Sustainable Development Goals
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Aligned with <span className="text-primary">Global Goals</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our initiatives directly contribute to 12 of the 17 UN Sustainable
            Development Goals, driving measurable progress toward a sustainable future.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 lg:gap-6 max-w-5xl mx-auto">
          {sdgGoals.map((goal, index) => (
            <motion.div
              key={goal.number}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group cursor-pointer"
            >
              <div
                className="aspect-square rounded-xl flex flex-col items-center justify-center p-3 text-center shadow-sm hover:shadow-lg transition-all duration-300"
                style={{ backgroundColor: goal.color }}
              >
                <span className="text-2xl lg:text-3xl font-bold text-white mb-1">
                  {goal.number}
                </span>
                <span className="text-xs text-white/90 font-medium leading-tight hidden sm:block">
                  {goal.name}
                </span>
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
          <p className="text-muted-foreground text-sm">
            Learn more about how our projects contribute to each goal in our{" "}
            <a href="#" className="text-primary hover:underline font-medium">
              Sustainability Report
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
