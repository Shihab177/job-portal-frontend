"use client";

import { ReactNode } from "react";
import { Bookmark, BriefcaseBusiness, Check, Clock3, Facebook, Linkedin, MapPin, Twitter, Wallet } from "lucide-react";
import { ContactMiniForm } from "@/components/jobs/contact-mini-form";
import { JobCard } from "@/components/jobs/job-card";
import { JobOverviewCard } from "@/components/jobs/job-overview-card";
import { Button } from "@/components/ui/button";
import { useGetJobBySlugQuery } from "@/store/api/jobPortalApi";

export function JobDetailsSections({ slug }: { slug: string }) {
  const { data, isLoading, isError } = useGetJobBySlugQuery(slug);

  if (isLoading) return <SectionFallback message="Loading job details..." />;
  if (isError || !data) return <SectionFallback message="Job details could not be loaded." />;

  const { job, related } = data;

  return (
    <section className="section-space">
      <div className="container-shell grid gap-10 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="panel p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="pill">{job.postedAgo}</span>
              <Bookmark className="h-6 w-6 text-slate-400" />
            </div>
            <div className="mt-5 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex items-start gap-4">
                <div className={`h-14 w-14 rounded-full bg-gradient-to-br ${job.color}`} />
                <div>
                  <h2 className="text-4xl font-extrabold sm:text-6xl">{job.title}</h2>
                  <p className="mt-2 text-xl text-brand-soft">{job.company}</p>
                </div>
              </div>
              <Button className="w-full sm:w-auto sm:px-10">Apply Job</Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-lg text-brand-soft">
              <Meta icon={<BriefcaseBusiness className="h-5 w-5 text-brand" />} value={job.category} />
              <Meta icon={<Clock3 className="h-5 w-5 text-brand" />} value={job.schedule} />
              <Meta icon={<Wallet className="h-5 w-5 text-brand" />} value={job.salary} />
              <Meta icon={<MapPin className="h-5 w-5 text-brand" />} value={job.location} />
            </div>
          </div>

          <section className="mt-10">
            <h3 className="text-4xl font-bold">Job Description</h3>
            <div className="mt-6 space-y-5 text-lg leading-9 text-brand-ink/90">
              {job.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <DetailList title="Key Responsibilities" items={job.responsibilities} />
          <DetailList title="Professional Skills" items={job.skills} />

          <section className="mt-10">
            <h3 className="text-4xl font-bold">Tags:</h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {job.tags.map((tag) => (
                <span key={tag} className="pill">{tag}</span>
              ))}
            </div>
          </section>

          <div className="mt-10 flex flex-wrap items-center gap-5 text-2xl font-semibold">
            <span>Share Job:</span>
            <div className="flex gap-4">
              <Facebook className="h-7 w-7" />
              <Twitter className="h-7 w-7" />
              <Linkedin className="h-7 w-7" />
            </div>
          </div>

          <section className="mt-16">
            <h3 className="text-5xl font-extrabold">Related Jobs</h3>
            <p className="mt-4 text-lg text-brand-soft">At eu lobortis pretium tincidunt amet lacus ut aenean aliquet</p>
            <div className="mt-8 space-y-6">
              {related.map((item) => (
                <JobCard key={item.id} job={item} />
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <JobOverviewCard job={job} />
          <ContactMiniForm />
        </div>
      </div>
    </section>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-10">
      <h3 className="text-4xl font-bold">{title}</h3>
      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div key={item} className="flex gap-4 text-lg leading-8 text-brand-ink/90">
            <Check className="mt-1 h-5 w-5 text-brand" />
            <p>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Meta({ icon, value }: { icon: ReactNode; value: string }) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      <span>{value}</span>
    </div>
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
