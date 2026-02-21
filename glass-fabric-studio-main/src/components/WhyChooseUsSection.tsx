import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Leaf, Clock, Award } from "lucide-react";

const reasons = [
  { icon: Shield, title: "Trusted Quality", description: "ISO-certified processes ensuring consistent, premium output" },
  { icon: Leaf, title: "Eco-Friendly", description: "Sustainable practices with reduced water usage and organic dyes" },
  { icon: Clock, title: "On-Time Delivery", description: "Reliable timelines backed by efficient supply chain management" },
  { icon: Award, title: "Industry Expertise", description: "Two decades of experience serving global B2B clients" },
];

const WhyChooseUsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-us" ref={ref} className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground mb-4">
            Our Promise
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
            Why <span className="italic font-semibold text-primary">Choose Us</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="text-center group"
            >
              <div className="w-20 h-20 mx-auto rounded-full glass-card-light flex items-center justify-center mb-6 group-hover:glow-indigo transition-shadow duration-500">
                <reason.icon className="w-9 h-9 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {reason.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
