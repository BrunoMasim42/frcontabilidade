import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-overlay-dark" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="font-body text-accent text-sm uppercase tracking-[0.3em] mb-4">
            Excelência em Contabilidade
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            Soluções Contábeis
            <br />
            <span className="text-gradient-gold">para o Seu Negócio</span>
          </h1>
          <p className="font-body text-primary-foreground/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Transformamos a gestão financeira da sua empresa com serviços 
            contábeis modernos, eficientes e personalizados.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#quem-somos"
              className="inline-block bg-gold-gradient text-accent-foreground font-body font-semibold px-8 py-4 rounded-lg text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              Conheça-nos
            </a>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-primary-foreground/30 text-primary-foreground font-body font-semibold px-8 py-4 rounded-lg text-sm uppercase tracking-wider hover:border-accent hover:text-accent transition-colors"
            >
              Fale Conosco
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-2 bg-accent rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
