type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      {eyebrow ? <span className="pill mb-4">{eyebrow}</span> : null}
      <h2 className="text-3xl font-extrabold tracking-tight text-brand-ink md:text-5xl">{title}</h2>
      {description ? <p className="mt-4 max-w-2xl text-base leading-7 text-brand-soft md:text-lg">{description}</p> : null}
    </div>
  );
}
