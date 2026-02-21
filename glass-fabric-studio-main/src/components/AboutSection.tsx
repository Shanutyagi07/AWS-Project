import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import fabricTexture from "@/assets/fabric-texture.jpg";

const AboutSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground mb-4">
            Our Story
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground mb-6 leading-tight">
            Woven with <span className="italic font-semibold text-primary">Tradition</span>,<br />
            Built for <span className="italic font-semibold text-primary">Tomorrow</span>
          </h2>
          <div className="glass-card-light rounded-2xl p-8">
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-4">
              With over two decades of expertise in textile manufacturing, we combine traditional craftsmanship with modern technology to deliver fabrics that meet the highest industry standards.
            </p>
            <p className="font-body text-base text-muted-foreground leading-relaxed">
              From raw fiber to finished fabric, every step of our process is guided by a commitment to quality, sustainability, and innovation. We serve clients across industries — fashion, home furnishings, and technical textiles.
            </p>
          </div>
        </motion.div>

        {/* Image with floating effect */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-3xl overflow-hidden shadow-2xl animate-float">
            <img
              src={fabricTexture}
              alt="Premium cotton fabric texture"
              className="w-full h-[500px] object-cover"
            />
          </div>
          {/* Decorative glass badge */}
          <div className="absolute -bottom-6 -left-6 glass-card-light rounded-2xl p-6 glow-indigo">
            <p className="font-display text-3xl font-bold text-primary">20+</p>
            <p className="font-body text-sm text-muted-foreground">Years of Excellence</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
