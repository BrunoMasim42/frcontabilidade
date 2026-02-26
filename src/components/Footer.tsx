import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <span className="text-2xl font-display font-bold text-primary-foreground">
              FR<span className="text-gradient-gold">Contabilidade</span>
            </span>
            <p className="font-body text-primary-foreground/60 text-sm mt-4 leading-relaxed">
              Soluções contábeis modernas e personalizadas para o crescimento do seu negócio.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-primary-foreground mb-4">
              Links Rápidos
            </h4>
            <nav className="flex flex-col gap-2">
              {["Início", "Quem Somos", "Atuação e Ações"].map((item) => (
                <a
                  key={item}
                  href={`#${item === "Início" ? "inicio" : item === "Quem Somos" ? "quem-somos" : "atuacao"}`}
                  className="font-body text-primary-foreground/60 text-sm hover:text-accent transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold text-primary-foreground mb-4">
              Contato
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="font-body text-primary-foreground/60 text-sm">
                  Rua Exemplo, 123 — Centro, Cidade/UF
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="font-body text-primary-foreground/60 text-sm">
                  (00) 0000-0000
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="font-body text-primary-foreground/60 text-sm">
                  contato@frcontabilidade.com.br
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center">
          <p className="font-body text-primary-foreground/40 text-sm">
            © {new Date().getFullYear()} FRContabilidade. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
