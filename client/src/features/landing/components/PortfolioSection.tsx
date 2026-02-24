import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    slug: "sistema-gestion-deportiva",
    title: "Sistema de Gestión Deportiva",
    description:
      "Plataforma integral para la administración de gimnasios y clubes deportivos con control de membresías, pagos y reservas.",
    image: "/placeholder.svg",
  },
  {
    slug: "ecommerce-retail",
    title: "E-commerce Retail Premium",
    description:
      "Tienda en línea de alto rendimiento con integración de pasarelas de pago, inventario en tiempo real y analíticas avanzadas.",
    image: "/placeholder.svg",
  },
  {
    slug: "dashboard-analytics",
    title: "Dashboard de Analíticas",
    description:
      "Panel de control ejecutivo con visualización de datos en tiempo real, reportes automatizados y alertas inteligentes.",
    image: "/placeholder.svg",
  },
  {
    slug: "app-logistica",
    title: "App de Logística",
    description:
      "Aplicación de gestión logística con rastreo GPS, optimización de rutas y notificaciones automáticas para clientes.",
    image: "/placeholder.svg",
  },
  {
    slug: "portal-educativo",
    title: "Portal Educativo",
    description:
      "Plataforma de aprendizaje en línea con gestión de cursos, evaluaciones interactivas y certificaciones digitales.",
    image: "/placeholder.svg",
  },
];

const PortfolioSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animationId: number;
    let scrollPos = 0;
    const speed = 0.5;

    const step = () => {
      if (!isPaused && el) {
        scrollPos += speed;
        // Reset when we've scrolled through half (the duplicated set)
        if (scrollPos >= el.scrollWidth / 2) {
          scrollPos = 0;
        }
        el.scrollLeft = scrollPos;
      }
      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  const allProjects = [...projects, ...projects];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
            Portafolio
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Nuestro{" "}
            <span className="gradient-text">Portafolio</span>
          </h2>
          <p className="text-muted-foreground">
            Proyectos que demuestran nuestra capacidad de crear soluciones
            tecnológicas de alto impacto para empresas de diversos sectores.
          </p>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-hidden px-6"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {allProjects.map((project, i) => (
          <Link
            key={i}
            to={`/portfolio/${project.slug}`}
            className="gradient-border group block w-[350px] flex-shrink-0 rounded-xl border border-border bg-card transition-all hover:bg-accent/50"
          >
            <div className="aspect-video w-full overflow-hidden rounded-t-xl bg-secondary">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover opacity-60 transition-opacity group-hover:opacity-100"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {project.title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors group-hover:text-foreground">
                Ver caso de estudio
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default PortfolioSection;
