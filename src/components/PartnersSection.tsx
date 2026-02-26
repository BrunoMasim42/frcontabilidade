import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// ✅ Importe suas logos aqui
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo1.png";
import logo3 from "../assets/logo1.png";
import logo4 from "../assets/logo1.png";
import logo5 from "../assets/logo1.png";
import logo6 from "../assets/logo1.png";

const PartnersSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  // ✅ Array com todas as logos
  const partnerLogos = [
    logo1,
    logo1,
    logo1,
    logo1,
    logo1,
    logo1,
  ];

  return (
    <section id="parceiros" className="py-24 bg-secondary">
      <div className="container mx-auto px-6" ref={ref}>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-3">
            Nossos
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Parceiros
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {partnerLogos.map((logo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-card border border-border rounded-xl h-28 flex items-center justify-center hover:shadow-md transition-shadow"
            >
              <img 
                src={logo} 
                alt={`Logo parceiro ${i + 1}`} 
                className="max-h-20 object-contain"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PartnersSection;