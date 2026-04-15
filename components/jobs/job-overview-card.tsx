import { BriefcaseBusiness, GraduationCap, MapPin, Medal, UserRound, Wallet } from "lucide-react";
import { Job } from "@/lib/types";

const iconMap = [UserRound, UserRound, BriefcaseBusiness, Medal, GraduationCap, Wallet, MapPin];

export function JobOverviewCard({ job }: { job: Job }) {
  return (
    <div className="rounded-[28px] bg-brand-muted p-6">
      <h3 className="text-2xl font-bold text-brand-ink">Job Overview</h3>
      <div className="mt-6 space-y-5">
        {job.overview.map((item, index) => {
          const Icon = iconMap[index] ?? UserRound;
          return (
            <div key={item.label} className="flex gap-4">
              <Icon className="mt-1 h-6 w-6 text-brand" />
              <div>
                <p className="text-xl font-semibold text-brand-ink">{item.label}</p>
                <p className="text-lg text-brand-soft">{item.value}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 h-64 rounded-[24px] border border-brand/10 bg-[radial-gradient(circle_at_70%_40%,rgba(51,161,151,0.45),transparent_10%),linear-gradient(135deg,#f6fbfb,#edf6f4)]" />
    </div>
  );
}
