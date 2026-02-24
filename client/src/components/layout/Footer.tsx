import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="font-mono text-lg text-muted-foreground">&lt;/&gt;</span>
              <span className="text-lg font-bold tracking-tight">
                <span className="gradient-text">GEPI</span>{" "}
                <span className="text-foreground">SOFTWARE</span>
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Transformamos ideas en soluciones digitales escalables. Su socio
              tecnológico de confianza para el crecimiento empresarial.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Inicio", href: "/#inicio", isLink: false },
                { label: "Nosotros", href: "/nosotros", isLink: true },
                { label: "Servicios", href: "/#servicios", isLink: false },
                { label: "Tecnologías", href: "/#tecnologias", isLink: false },
                { label: "Contacto", href: "/#contacto", isLink: false },
              ].map((l) => (
                <li key={l.href}>
                  {l.isLink ? (
                    <Link
                      to={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  ) : (
                    <a
                      href={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                contacto@gepisoftware.com
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                Ciudad, País
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border py-6">
        <p className="text-center text-xs text-muted-foreground">
          © 2026 GEPI Software — Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
