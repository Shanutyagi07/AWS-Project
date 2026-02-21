import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, MapPin, Phone, Mail } from "lucide-react";
import factoryImg from "@/assets/factory.jpg";

const ContactSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img src={factoryImg} alt="Textile factory" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/85 backdrop-blur-sm" />
      </div>

      <div className="relative z-10 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <p className="font-body text-sm tracking-[0.25em] uppercase text-cotton/60 mb-4">
              Let's Connect
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-cotton">
              Get in <span className="italic font-semibold">Touch</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="glass-card rounded-2xl p-8 space-y-6">
                {[
                  { icon: MapPin, label: "Visit Us", value: "Industrial Area, Sector 7\nTextile District, India" },
                  { icon: Phone, label: "Call Us", value: "+91 98765 43210" },
                  { icon: Mail, label: "Email Us", value: "info@textileco.com" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-cotton/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-cotton/70" />
                    </div>
                    <div>
                      <p className="font-body text-sm text-cotton/50 mb-1">{item.label}</p>
                      <p className="font-body text-base text-cotton/90 whitespace-pre-line">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-cotton/5 border border-cotton/10 text-cotton placeholder:text-cotton/30 font-body text-sm focus:outline-none focus:border-cotton/30 transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-cotton/5 border border-cotton/10 text-cotton placeholder:text-cotton/30 font-body text-sm focus:outline-none focus:border-cotton/30 transition-colors"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full px-4 py-3 rounded-xl bg-cotton/5 border border-cotton/10 text-cotton placeholder:text-cotton/30 font-body text-sm focus:outline-none focus:border-cotton/30 transition-colors"
                />
                <textarea
                  placeholder="Tell us about your requirements..."
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-cotton/5 border border-cotton/10 text-cotton placeholder:text-cotton/30 font-body text-sm focus:outline-none focus:border-cotton/30 transition-colors resize-none"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3.5 rounded-xl bg-cotton text-primary font-body font-semibold text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-sand transition-colors duration-300"
                >
                  {submitted ? "Message Sent ✓" : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
