import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  { number: "01", title: "Fiber Selection", description: "Sourcing premium raw fibers from trusted suppliers worldwide" },
  { number: "02", title: "Spinning & Weaving", description: "Precision spinning and weaving with modern automated looms" },
  { number: "03", title: "Dyeing & Treatment", description: "Eco-certified dyeing processes with consistent color matching" },
  { number: "04", title: "Quality Testing", description: "Rigorous testing for strength, colorfastness, and durability" },
  { number: "05", title: "Finishing & Packing", description: "Final treatments and careful packaging for delivery" },
];

const ProcessSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" ref={ref} className="section-padding bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground mb-4">
            How We Work
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
            Manufacturing <span className="italic font-semibold text-primary">Process</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-border -translate-y-1/2" />

          <div className="grid lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative text-center"
              >
                {/* Number circle */}
                <div className="w-16 h-16 mx-auto rounded-full bg-primary flex items-center justify-center mb-6 relative z-10 glow-indigo">
                  <span className="font-display text-lg font-bold text-primary-foreground">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
