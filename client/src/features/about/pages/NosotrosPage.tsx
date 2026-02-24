import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutSection from "../components/AboutSection";
import { Linkedin } from "lucide-react";

const founders = [
  {
    name: "Carlos Martínez",
    role: "Co-Fundador & Director de Tecnología",
    bio: "Especialista en desarrollo de software enfocado en crear arquitecturas escalables y seguras para potenciar el crecimiento empresarial. Con más de una década de experiencia liderando equipos técnicos de alto rendimiento.",
    image: "/placeholder.svg",
    linkedin: "#",
  },
  {
    name: "Andrea López",
    role: "Co-Fundadora & Directora de Operaciones",
    bio: "Experta en gestión de proyectos tecnológicos y estrategia digital, con amplia experiencia transformando procesos empresariales a través de soluciones innovadoras y metodologías ágiles.",
    image: "/placeholder.svg",
    linkedin: "#",
  },
];

const team = [
  { name: "Miguel Torres", role: "Desarrollador Full Stack", image: "/placeholder.svg" },
  { name: "Sofía Ramírez", role: "Diseñadora UI/UX", image: "/placeholder.svg" },
  { name: "Diego Herrera", role: "Desarrollador Backend", image: "/placeholder.svg" },
  { name: "Valentina Cruz", role: "Project Manager", image: "/placeholder.svg" },
];

const NosotrosPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative flex items-center overflow-hidden pb-16 pt-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="glow-orb absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[hsl(187_92%_58%/0.08)]" />
          <div className="glow-orb absolute right-0 top-1/3 h-64 w-64 rounded-full bg-[hsl(271_81%_56%/0.06)]" />
        </div>
        <div className="container relative mx-auto px-6 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
            Quiénes Somos
          </p>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Conoce a <span className="gradient-text">GEPI Software</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Nuestra misión es empoderar a las empresas con tecnología de
            vanguardia. Creemos que cada negocio merece herramientas digitales que
            impulsen su crecimiento, optimicen sus operaciones y les den una
            ventaja competitiva real en el mercado.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <AboutSection />

      {/* Founders */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
              Liderazgo
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Nuestro <span className="gradient-text">Equipo</span>
            </h2>
          </div>

          {/* Leadership tier */}
          <div className="mx-auto mb-16 grid max-w-4xl gap-8 md:grid-cols-2">
            {founders.map((f) => (
              <div
                key={f.name}
                className="gradient-border rounded-xl border border-border bg-card p-8 text-center transition-all hover:bg-accent/50"
              >
                <div className="mx-auto mb-6 h-32 w-32 overflow-hidden rounded-full bg-secondary">
                  <img
                    src={f.image}
                    alt={f.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground">{f.name}</h3>
                <p className="mb-4 text-sm font-medium text-primary">{f.role}</p>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  {f.bio}
                </p>
                <a
                  href={f.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            ))}
          </div>

          {/* Team tier */}
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((t) => (
              <div
                key={t.name}
                className="rounded-xl border border-border bg-card p-6 text-center transition-all hover:bg-accent/50"
              >
                <div className="mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full bg-secondary">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h4 className="text-sm font-semibold text-foreground">{t.name}</h4>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default NosotrosPage;
