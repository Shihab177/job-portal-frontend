import { ReactNode } from "react";
import { Bookmark, BriefcaseBusiness, Clock3, MapPin, Wallet } from "lucide-react";
import { Job } from "@/lib/types";
import { Button } from "@/components/ui/button";

export function JobCard({ job }: { job: Job }) {
  return (
    <article className="panel p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <span className="pill">{job.postedAgo}</span>
        <Bookmark className="h-5 w-5 text-slate-400" />
      </div>
      <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div className={`h-12 w-12 rounded-full bg-gradient-to-br ${job.color}`} />
          <div>
            <h3 className="text-2xl font-bold text-brand-ink sm:text-4xl">{job.title}</h3>
            <p className="mt-2 text-base text-brand-soft sm:text-xl">{job.company}</p>
          </div>
        </div>
        <Button href={`/jobs/${job.slug}`} className="w-full sm:w-auto">
          Job Details
        </Button>
      </div>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-brand-soft sm:text-lg">
        <MetaItem icon={<BriefcaseBusiness className="h-5 w-5 text-brand" />} value={job.category} />
        <MetaItem icon={<Clock3 className="h-5 w-5 text-brand" />} value={job.schedule} />
        <MetaItem icon={<Wallet className="h-5 w-5 text-brand" />} value={job.salary} />
        <MetaItem icon={<MapPin className="h-5 w-5 text-brand" />} value={job.location} />
      </div>
    </article>
  );
}

function MetaItem({ icon, value }: { icon: ReactNode; value: string }) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      <span>{value}</span>
    </div>
  );
}
