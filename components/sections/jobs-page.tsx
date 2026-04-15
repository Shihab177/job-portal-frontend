"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { FilterSidebar } from "@/components/jobs/filter-sidebar";
import { JobCard } from "@/components/jobs/job-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { useGetJobsPageQuery } from "@/store/api/jobPortalApi";

export function JobsPageSections({ selectedCategory = "" }: { selectedCategory?: string }) {
  const { data, isLoading, isError } = useGetJobsPageQuery(selectedCategory ? { category: selectedCategory } : undefined);

  if (isLoading) return <SectionFallback message="Loading jobs..." />;
  if (isError || !data) return <SectionFallback message="Jobs could not be loaded." />;

  return (
    <>
      <section className="section-space">
        <div className="container-shell grid gap-8 lg:grid-cols-[320px_1fr]">
          <FilterSidebar />
          <div>
            {selectedCategory ? (
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white">Category: {selectedCategory}</span>
                <Link href="/jobs" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-brand-ink transition hover:border-brand hover:text-brand">
                  Clear filter
                </Link>
              </div>
            ) : null}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-2xl text-brand-soft">Showing {data.jobs.length} jobs</p>
              <button className="flex items-center gap-3 rounded-2xl border border-slate-300 px-5 py-3 text-xl text-brand-soft">
                Sort by latest
                <ChevronDown className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-6">
              {data.jobs.length ? (
                data.jobs.map((job) => <JobCard key={job.id} job={job} />)
              ) : (
                <div className="panel p-8 text-center text-lg text-brand-soft">
                  {selectedCategory ? `No jobs found in ${selectedCategory} category.` : "No jobs available right now."}
                </div>
              )}
            </div>
            {data.jobs.length ? (
              <div className="mt-8 flex items-center justify-center gap-4">
                <button className="h-12 w-12 rounded-xl bg-brand text-lg font-semibold text-white">1</button>
                <button className="h-12 w-12 rounded-xl border border-slate-300 text-lg">2</button>
                <button className="rounded-xl border border-slate-300 px-5 py-3 text-lg">Next</button>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section-space bg-brand-muted">
        <div className="container-shell">
          <SectionHeading title="Top Company" description="At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum" align="center" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {data.topCompanies.map((company) => (
              <div key={company.name} className="panel p-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-xl font-bold text-white">
                  {company.name.slice(0, 1)}
                </div>
                <h3 className="mt-6 text-4xl font-bold">{company.name}</h3>
                <p className="mt-4 text-lg leading-8 text-brand-soft">{company.description}</p>
                <span className="pill mt-6">{company.openJobs}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function SectionFallback({ message }: { message: string }) {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="panel p-8 text-center text-lg text-brand-soft">{message}</div>
      </div>
    </section>
  );
}
