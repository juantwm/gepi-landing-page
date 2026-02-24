import { Lightbulb, Code2, Zap } from "lucide-react";

const benefits = [
  {
    icon: Lightbulb,
    title: "Innovación Constante",
    description:
      "Implementamos las tecnologías más avanzadas para mantener su negocio siempre a la vanguardia del mercado.",
  },
  {
    icon: Code2,
    title: "Desarrollo a Medida",
    description:
      "Cada línea de código se diseña específicamente para resolver los desafíos únicos de su empresa.",
  },
  {
    icon: Zap,
    title: "Eficiencia de Procesos",
    description:
      "Automatizamos y optimizamos sus operaciones para maximizar la productividad y reducir costos.",
  },
];

const AboutSection = () => {
  return (
    <section id="nosotros" className="py-24">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
            Nosotros
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Compromiso con la{" "}
            <span className="gradient-text">Excelencia Digital</span>
          </h2>
          <p className="text-muted-foreground">
            Somos un equipo de desarrolladores y diseñadores enfocados en crear
            soluciones tecnológicas que impulsan el crecimiento real de las
            empresas. Nuestra filosofía combina rigor técnico con visión
            estratégica.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="gradient-border group rounded-xl border border-border bg-card p-8 transition-all hover:bg-accent/50"
            >
              <div className="gradient-bg mb-4 inline-flex rounded-lg p-3">
                <b.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {b.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
