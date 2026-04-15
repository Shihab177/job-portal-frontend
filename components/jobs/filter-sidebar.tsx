import { ChevronDown, Search } from "lucide-react";

const groups = [
  { title: "Category", items: ["Commerce", "Telecommunications", "Hotels & Tourism", "Education", "Financial Services"] },
  { title: "Job Type", items: ["Full Time", "Part Time", "Freelance", "Seasonal", "Fixed-Price"] },
  { title: "Experience Level", items: ["No-experience", "Fresher", "Intermediate", "Expert"] },
  { title: "Date Posted", items: ["All", "Last Hour", "Last 24 Hours", "Last 7 Days", "Last 30 Days"] }
];

export function FilterSidebar() {
  return (
    <aside className="space-y-6">
      <div className="rounded-[28px] bg-brand-muted p-5">
        <h3 className="text-2xl font-bold text-brand-ink">Search by Job Title</h3>
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3">
          <Search className="h-5 w-5 text-slate-400" />
          <input className="w-full bg-transparent outline-none" placeholder="Job title or company" />
        </div>

        <div className="mt-6">
          <h4 className="text-2xl font-bold text-brand-ink">Location</h4>
          <div className="mt-3 flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-brand-soft">
            <span>Choose city</span>
            <ChevronDown className="h-5 w-5" />
          </div>
        </div>

        {groups.map((group) => (
          <div key={group.title} className="mt-6">
            <h4 className="text-2xl font-bold text-brand-ink">{group.title}</h4>
            <div className="mt-4 space-y-3">
              {group.items.map((item) => (
                <label key={item} className="flex items-center justify-between gap-3 text-lg text-brand-ink">
                  <span className="flex items-center gap-3">
                    <input type="checkbox" className="h-5 w-5 rounded border-brand-line" />
                    {item}
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-sm text-brand-soft">10</span>
                </label>
              ))}
            </div>
            {group.title === "Category" ? <button className="mt-5 w-full rounded-2xl bg-brand px-4 py-3 text-base font-semibold text-white">Show More</button> : null}
          </div>
        ))}

        <div className="mt-6">
          <h4 className="text-2xl font-bold text-brand-ink">Salary</h4>
          <div className="mt-4 h-2 rounded-full bg-white">
            <div className="h-2 w-2/3 rounded-full bg-brand" />
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 text-lg">
            <p>Salary: $0 - $9999</p>
            <button className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white">Apply</button>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="text-2xl font-bold text-brand-ink">Tags</h4>
          <div className="mt-4 flex flex-wrap gap-3">
            {["engineering", "design", "ui/ux", "marketing", "management", "soft", "construction"].map((tag) => (
              <span key={tag} className="pill">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-[28px] bg-gradient-to-b from-black/40 to-slate-500 p-8 text-white">
        <h3 className="text-4xl font-extrabold">WE ARE HIRING</h3>
        <p className="mt-3 text-2xl">Apply Today!</p>
        <div className="mt-6 h-72 rounded-[24px] bg-white/10 backdrop-blur" />
      </div>
    </aside>
  );
}
