import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TreePine, Waves, Fish, Recycle } from "lucide-react";

const stats = [
  {
    icon: TreePine,
    value: 250000,
    suffix: "+",
    label: "Trees Planted",
    color: "text-primary",
  },
  {
    icon: Waves,
    value: 75,
    suffix: "+",
    label: "Water Bodies Cleaned",
    color: "text-accent",
  },
  {
    icon: Fish,
    value: 25000,
    suffix: "+",
    label: "Animals Rescued",
    color: "text-secondary",
  },
  {
    icon: Recycle,
    value: 1000,
    suffix: "+",
    label: "Tons Plastic Recycled",
    color: "text-earth-leaf",
  },
];

function Counter({
  target,
  suffix,
  inView,
}: {
  target: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target, inView]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function ImpactStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="impact" className="py-20 bg-muted relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary blur-3xl" />
        <div className="absolute bottom-20 right-10 w-64 h-64 rounded-full bg-secondary blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Our Impact
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Protecting Our <span className="text-primary">Planet</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every initiative we undertake creates measurable impact for oceans,
            wildlife, and ecosystems across India.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="bg-background rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 text-center">
                <div className={`inline-flex p-3 rounded-xl bg-muted mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className={`font-display text-3xl lg:text-4xl font-bold ${stat.color} mb-2`}>
                  <Counter target={stat.value} suffix={stat.suffix} inView={isInView} />
                </div>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
