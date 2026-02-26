import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FileText,
  Calculator,
  Briefcase,
  BarChart3,
  Scale,
  Building2,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Contabilidade Fiscal",
    desc: "Gestão tributária eficiente com planejamento estratégico para redução de impostos.",
  },
  {
    icon: Calculator,
    title: "Departamento Pessoal",
    desc: "Folha de pagamento, admissões, rescisões e toda a rotina trabalhista.",
  },
  {
    icon: Briefcase,
    title: "Abertura de Empresas",
    desc: "Assessoria completa para constituição e legalização do seu negócio.",
  },
  {
    icon: BarChart3,
    title: "Consultoria Financeira",
    desc: "Análises e relatórios gerenciais para tomada de decisões assertivas.",
  },
  {
    icon: Scale,
    title: "Assessoria Tributária",
    desc: "Enquadramento e planejamento tributário para otimizar seus resultados.",
  },
  {
    icon: Building2,
    title: "Contabilidade Societária",
    desc: "Alterações contratuais, fusões, cisões e toda gestão societária.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="atuacao" className="py-24 bg-primary">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-3">
            Atuação e Ações
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground leading-tight">
            Nossos Serviços
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-primary-foreground/5 border border-primary-foreground/10 rounded-xl p-8 hover:bg-primary-foreground/10 transition-all duration-300"
            >
              <service.icon className="w-10 h-10 text-accent mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="font-display text-xl font-semibold text-primary-foreground mb-3">
                {service.title}
              </h3>
              <p className="font-body text-primary-foreground/60 text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
