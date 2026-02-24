import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      {/* Glow orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="glow-orb absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[hsl(187_92%_58%/0.12)]" />
        <div className="glow-orb absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[hsl(271_81%_56%/0.10)]" />
        <div className="glow-orb absolute bottom-1/4 left-1/3 h-64 w-64 rounded-full bg-[hsl(217_91%_60%/0.08)]" />
      </div>

      <div className="container relative mx-auto px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Soluciones de{" "}
            <span className="gradient-text">Software a Medida</span>{" "}
            para Optimizar y Escalar su Empresa.
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            En GEPI Software, estamos comprometidos con la innovación y la
            eficiencia. Desarrollamos herramientas tecnológicas personalizadas que
            se ajustan a las necesidades reales de su negocio, optimizando sus
            procesos para garantizar resultados medibles.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#contacto">
              <Button
                size="lg"
                className="gradient-bg border-0 px-8 text-base font-semibold text-primary-foreground hover:opacity-90"
              >
                Cotizar Proyecto
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <a href="#servicios">
              <Button
                size="lg"
                variant="outline"
                className="border-border px-8 text-base font-semibold text-foreground hover:bg-accent"
              >
                Ver Servicios
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
