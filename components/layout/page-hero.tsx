type PageHeroProps = {
  title: string;
  subtitle?: string;
};

export function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="bg-black py-20 md:py-28">
      <div className="container-shell text-center text-white">
        <h1 className="text-4xl font-extrabold md:text-7xl">{title}</h1>
        {subtitle ? <p className="mt-4 text-white/70">{subtitle}</p> : null}
      </div>
    </section>
  );
}
