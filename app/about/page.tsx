import { PageHero } from "@/components/layout/page-hero";
import { AboutPageSections } from "@/components/sections/about-page";

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" />
      <AboutPageSections />
    </>
  );
}
