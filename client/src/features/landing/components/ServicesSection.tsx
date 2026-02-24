import { Monitor, ShoppingCart, Rocket, Dumbbell } from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Desarrollo de Software a Medida",
    description:
      "Construimos aplicaciones escalables y seguras, diseñadas desde cero para adaptarse a sus flujos de trabajo y necesidades específicas.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce y Plataformas de Venta",
    description:
      "Tiendas en línea robustas con pasarelas de pago integradas, gestión de inventario y experiencias de compra optimizadas.",
  },
  {
    icon: Rocket,
    title: "Landing Pages de Alto Rendimiento",
    description:
      "Páginas de aterrizaje optimizadas para conversión con diseño atractivo, carga rápida y métricas de rendimiento claras.",
  },
  {
    icon: Dumbbell,
    title: "Sistemas de Gestión para Gyms y Clubes",
    description:
      "Plataformas completas para administrar membresías, pagos, reservas y comunicación con socios deportivos.",
  },
];

const ServicesSection = () => {
  return (
    <section id="servicios" className="py-24">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
            Servicios
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Soluciones que{" "}
            <span className="gradient-text">Impulsan Resultados</span>
          </h2>
          <p className="text-muted-foreground">
            Ofrecemos un portafolio completo de servicios de desarrollo para
            cubrir cada aspecto digital de su empresa.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {services.map((s) => (
            <div
              key={s.title}
              className="gradient-border group rounded-xl border border-border bg-card p-8 transition-all hover:bg-accent/50"
            >
              <div className="mb-5 inline-flex rounded-lg border border-border bg-secondary p-3 transition-colors group-hover:border-primary/30">
                <s.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
