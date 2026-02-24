import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Inicio", href: "/#inicio", isAnchor: true },
  { label: "Nosotros", href: "/nosotros", isAnchor: false },
  { label: "Servicios", href: "/#servicios", isAnchor: true },
  { label: "Tecnologías", href: "/#tecnologias", isAnchor: true },
  { label: "Contacto", href: "/#contacto", isAnchor: true },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg shadow-background/50" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2">
          <span className="text-muted-foreground font-mono text-lg">&lt;/&gt;</span>
          <span className="text-xl font-bold tracking-tight">
            <span className="gradient-text">GEPI</span>{" "}
            <span className="text-foreground">SOFTWARE</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) =>
            l.isAnchor ? (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.href}
                to={l.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </Link>
            )
          )}
        </nav>

        <a href="/#contacto" className="hidden md:block">
          <Button className="gradient-bg border-0 font-semibold text-primary-foreground hover:opacity-90">
            Agendar Reunión
          </Button>
        </a>

        {/* Mobile toggle */}
        <button
          className="text-foreground md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="glass border-t border-border px-6 pb-6 md:hidden">
          {navLinks.map((l) =>
            l.isAnchor ? (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.href}
                to={l.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </Link>
            )
          )}
          <a href="/#contacto" onClick={() => setMobileOpen(false)}>
            <Button className="gradient-bg mt-2 w-full border-0 font-semibold text-primary-foreground">
              Agendar Reunión
            </Button>
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
