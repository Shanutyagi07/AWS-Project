import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Layers, Droplets, Paintbrush, Sparkles } from "lucide-react";

const products = [
  {
    icon: Layers,
    title: "Cotton Fabric",
    description: "Premium quality cotton fabrics in various weaves — plain, twill, satin — for fashion and home textiles.",
  },
  {
    icon: Sparkles,
    title: "Blended Yarn",
    description: "High-performance blended yarns combining natural and synthetic fibers for durability and comfort.",
  },
  {
    icon: Paintbrush,
    title: "Dyeing & Printing",
    description: "State-of-the-art dyeing and printing services with eco-friendly processes and vibrant color retention.",
  },
  {
    icon: Droplets,
    title: "Finishing Services",
    description: "Advanced finishing treatments — softening, water-repellent, wrinkle-free — for superior fabric performance.",
  },
];

const ProductsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="products" ref={ref} className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground mb-4">
            What We Offer
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
            Products & <span className="italic font-semibold text-primary">Capabilities</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card-light rounded-2xl p-8 hover-tilt cursor-default group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <product.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {product.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
