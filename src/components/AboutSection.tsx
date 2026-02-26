import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, TrendingUp, Users } from "lucide-react";

const stats = [
  { icon: Shield, value: "15+", label: "Anos de Experiência" },
  { icon: Users, value: "500+", label: "Clientes Atendidos" },
  { icon: TrendingUp, value: "98%", label: "Satisfação" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="quem-somos" className="py-24 bg-background">
      <div className="container mx-auto px-6" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-3">
              Quem Somos
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Compromisso com a{" "}
              <span className="text-accent">excelência contábil</span>
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Somos um escritório de contabilidade dedicado a oferecer soluções completas 
              e personalizadas para empresas de todos os portes. Nossa equipe de profissionais 
              qualificados trabalha com transparência, ética e compromisso.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              Com anos de experiência no mercado, atuamos nas áreas fiscal, tributária, 
              trabalhista e societária, sempre buscando as melhores estratégias para o 
              crescimento dos nossos clientes.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                className="bg-card border border-border rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <stat.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                <p className="font-display text-3xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="font-body text-sm text-muted-foreground mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
