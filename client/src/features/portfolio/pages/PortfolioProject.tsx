import { useParams, Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const PortfolioProject = () => {
  const { projectName } = useParams();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pb-24 pt-32">
        <div className="container mx-auto px-6">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al Inicio
          </Link>

          <div className="mx-auto max-w-3xl">
            <div className="mb-8 aspect-video overflow-hidden rounded-xl bg-secondary">
              <img
                src="/placeholder.svg"
                alt={projectName}
                className="h-full w-full object-cover"
              />
            </div>

            <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              <span className="gradient-text">
                {projectName
                  ?.split("-")
                  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                  .join(" ")}
              </span>
            </h1>

            <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
              Este es un caso de estudio detallado del proyecto. Aquí se
              documentan los desafíos técnicos, las soluciones implementadas, el
              stack tecnológico utilizado y los resultados obtenidos para el
              cliente.
            </p>

            <div className="rounded-xl border border-border bg-card p-8">
              <h2 className="mb-4 text-xl font-bold text-foreground">
                Detalles del Proyecto
              </h2>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><strong className="text-foreground">Cliente:</strong> Empresa ejemplo</li>
                <li><strong className="text-foreground">Duración:</strong> 3 meses</li>
                <li><strong className="text-foreground">Stack:</strong> React, Node.js, PostgreSQL</li>
                <li><strong className="text-foreground">Resultado:</strong> +40% eficiencia operativa</li>
              </ul>
            </div>

            <div className="mt-8">
              <Link to="/#contacto">
                <Button className="gradient-bg border-0 font-semibold text-primary-foreground hover:opacity-90">
                  Iniciar un proyecto similar
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PortfolioProject;
