import { PageHero } from "@/components/layout/page-hero";
import { JobDetailsSections } from "@/components/sections/job-details-page";

export default async function JobDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <>
      <PageHero title="Job Details" />
      <JobDetailsSections slug={slug} />
    </>
  );
}
