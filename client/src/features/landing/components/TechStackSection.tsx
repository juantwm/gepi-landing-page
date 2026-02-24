const techs = [
  { name: "Java", icon: "☕" },
  { name: "JavaScript", icon: "JS" },
  { name: "TypeScript", icon: "TS" },
  { name: "Python", icon: "🐍" },
  { name: "Node.js", icon: "⬢" },
  { name: "Express", icon: "Ex" },
  { name: "MySQL", icon: "🐬" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Git", icon: "⎇" },
  { name: "GitHub", icon: "GH" },
];

const TechStackSection = () => {
  return (
    <section id="tecnologias" className="border-y border-border py-24">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
            Tecnologías
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Nuestro{" "}
            <span className="gradient-text">Stack Tecnológico</span>
          </h2>
          <p className="text-muted-foreground">
            Trabajamos con las herramientas y frameworks más confiables de la
            industria para entregar soluciones robustas.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {techs.map((t) => (
            <div
              key={t.name}
              className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:bg-accent/50"
            >
              <span className="text-3xl font-bold text-muted-foreground transition-colors group-hover:text-foreground font-mono">
                {t.icon}
              </span>
              <span className="text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                {t.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
