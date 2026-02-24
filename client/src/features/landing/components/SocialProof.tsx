const logos = [
  "Acme Corp",
  "TechVision",
  "DataFlow",
  "CloudSync",
  "NexGen",
  "InnovateLab",
  "Apex Digital",
  "CoreSystems",
];

const SocialProof = () => {
  return (
    <section className="border-y border-border py-12">
      <div className="container mx-auto px-6">
        <p className="mb-8 text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Empresas que confían en nuestro código
        </p>
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-background to-transparent" />
          <div className="marquee flex w-max gap-16">
            {[...logos, ...logos].map((name, i) => (
              <div
                key={i}
                className="flex h-10 items-center whitespace-nowrap text-lg font-semibold tracking-wide text-muted-foreground/40"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
