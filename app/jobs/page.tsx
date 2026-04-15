import { PageHero } from "@/components/layout/page-hero";
import { JobsPageSections } from "@/components/sections/jobs-page";

export default async function JobsPage({
  searchParams
}: {
  searchParams?: Promise<{ category?: string | string[] }>;
}) {
  const resolvedSearchParams = await searchParams;
  const categoryValue = resolvedSearchParams?.category;
  const selectedCategory = Array.isArray(categoryValue) ? categoryValue[0] : categoryValue;

  return (
    <>
      <PageHero title="Jobs" />
      <JobsPageSections selectedCategory={selectedCategory?.trim() || ""} />
    </>
  );
}
