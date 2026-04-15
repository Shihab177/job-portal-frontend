"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import {
  Activity,
  ArrowDownToLine,
  BadgeCheck,
  Bell,
  BriefcaseBusiness,
  Building2,
  ChevronRight,
  Clock3,
  CircleDollarSign,
  Eye,
  FileText,
  Heart,
  LayoutDashboard,
  Mail,
  MapPin,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  UserRound,
  Wallet,
  Users
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { CompanyStatus, DashboardCompanyRow, DashboardJobRow, DashboardListItem, JobStatus } from "@/lib/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  useCreateCompanyMutation,
  useCreateJobMutation,
  useDeleteCompanyMutation,
  useDeleteJobMutation,
  useGetAdminCompaniesQuery,
  useGetAdminJobsQuery,
  useGetCategoriesQuery,
  useGetDashboardSummaryQuery,
  useGetEmployerCompaniesQuery,
  useGetEmployerJobsQuery,
  useUpdateCompanyStatusMutation,
  useUpdateJobStatusMutation
} from "@/store/api/jobPortalApi";
import { addToast } from "@/store/features/uiSlice";

type MenuItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
  active?: boolean;
};

type JobFormState = {
  title: string;
  shortDescription: string;
  descriptions: string;
  responsibilities: string;
  skills: string;
  tags: string;
  employmentType: string;
  experienceLevel: string;
  degree: string;
  salaryMin: string;
  salaryMax: string;
  currency: string;
  location: string;
  workplaceMode: string;
  categoryId: string;
  companyId: string;
};

type CompanyFormState = {
  name: string;
  logoText: string;
  website: string;
  location: string;
  description: string;
};

const initialJobForm: JobFormState = {
  title: "",
  shortDescription: "",
  descriptions: "",
  responsibilities: "",
  skills: "",
  tags: "",
  employmentType: "Full time",
  experienceLevel: "2 Years",
  degree: "Bachelor",
  salaryMin: "",
  salaryMax: "",
  currency: "USD",
  location: "",
  workplaceMode: "onsite",
  categoryId: "",
  companyId: ""
};

const initialCompanyForm: CompanyFormState = {
  name: "",
  logoText: "",
  website: "",
  location: "",
  description: ""
};

function SalesChart({ values }: { values: number[] }) {
  const width = 760;
  const height = 300;
  const maxValue = Math.max(...values, 1);
  const stepX = width / Math.max(values.length - 1, 1);

  const points = values
    .map((value, index) => {
      const x = index * stepX;
      const y = height - (value / maxValue) * (height - 40) - 20;
      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `0,${height} ${points} ${width},${height}`;
  const labels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="rounded-[26px] border border-slate-100 bg-[#f6fffd] p-4 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">Statistics</p>
          <div className="mt-3 flex flex-wrap gap-5 sm:gap-8">
            <div>
              <p className="text-2xl font-extrabold text-slate-800 sm:text-3xl">${values.reduce((sum, item) => sum + item, 0).toLocaleString()}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Total Activity</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-slate-800 sm:text-3xl">${Math.round(values.reduce((sum, item) => sum + item, 0) / values.length).toLocaleString()}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Average Daily</p>
            </div>
          </div>
        </div>

        <div className="inline-flex self-start rounded-full bg-[#dff8f1] p-1 text-xs font-semibold text-slate-600">
          <span className="rounded-full bg-[#113b45] px-4 py-2 text-white">Week</span>
          <span className="px-4 py-2">Month</span>
          <span className="px-4 py-2">Year</span>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[520px] sm:min-w-[620px]">
          <svg viewBox={`0 0 ${width} ${height}`} className="h-[220px] w-full sm:h-[280px]">
            {[0, 1, 2, 3, 4].map((line) => {
              const y = 30 + line * 55;
              return <line key={line} x1="0" y1={y} x2={width} y2={y} stroke="#d8efe9" strokeWidth="1" />;
            })}
            <polygon points={areaPoints} fill="rgba(117, 232, 205, 0.18)" />
            <polyline points={points} fill="none" stroke="#ff5c65" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <div className="mt-2 grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            {labels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ActivityTable({
  title,
  items,
  emptyText
}: {
  title: string;
  items: DashboardListItem[];
  emptyText: string;
}) {
  return (
    <div className="rounded-[26px] border border-slate-100 bg-[#f6fffd] p-4 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-extrabold text-slate-800">{title}</h3>
        <button type="button" className="w-full rounded-full bg-[#103942] px-4 py-2 text-xs font-semibold text-white sm:w-auto">
          Live Feed
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {items.length ? (
          items.map((item) => (
            <div key={item.id} className="grid gap-3 rounded-[18px] bg-white px-4 py-3 sm:grid-cols-[minmax(0,1fr)_76px] sm:items-center">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800">{item.title}</p>
                <p className="truncate text-xs text-slate-500">{item.company}</p>
                <p className="mt-1 truncate text-xs text-slate-400">{item.meta}</p>
              </div>
              <button type="button" className="rounded-full bg-[#dff8f1] px-3 py-2 text-[11px] font-semibold text-[#0f8e78] sm:justify-self-end">
                Open
              </button>
            </div>
          ))
        ) : (
          <div className="rounded-[18px] bg-white px-4 py-6 text-sm text-slate-500">{emptyText}</div>
        )}
      </div>
    </div>
  );
}

function QuickTile({
  icon,
  title,
  text
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[22px] border border-slate-100 bg-[#f6fffd] p-5 text-center shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:p-6">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm">{icon}</div>
      <h4 className="mt-4 text-lg font-extrabold text-slate-800">{title}</h4>
      <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
    </div>
  );
}

function SectionPanel({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mt-5 rounded-[26px] border border-slate-100 bg-[#f6fffd] p-4 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:p-6">
      <h3 className="text-lg font-extrabold text-slate-800 sm:text-xl">{title}</h3>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </div>
  );
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString();
}

function statusClasses(status: JobStatus) {
  if (status === "published") return "bg-[#dbf7ee] text-[#0f8e78]";
  if (status === "pending") return "bg-[#fff4d6] text-[#a16207]";
  if (status === "closed") return "bg-[#fee2e2] text-[#b91c1c]";
  return "bg-slate-200 text-slate-600";
}

function JobStatusBadge({ status }: { status: JobStatus }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusClasses(status)}`}>{status}</span>;
}

function companyStatusClasses(status: CompanyStatus) {
  if (status === "approved") return "bg-[#dbf7ee] text-[#0f8e78]";
  if (status === "pending") return "bg-[#fff4d6] text-[#a16207]";
  return "bg-[#fee2e2] text-[#b91c1c]";
}

function CompanyStatusBadge({ status }: { status: CompanyStatus }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${companyStatusClasses(status)}`}>{status}</span>;
}

function JobsTable({
  title,
  subtitle,
  jobs,
  actions
}: {
  title: string;
  subtitle: string;
  jobs: DashboardJobRow[];
  actions?: (job: DashboardJobRow) => React.ReactNode;
}) {
  return (
    <div className="rounded-[26px] border border-slate-100 bg-[#f6fffd] p-4 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:p-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="text-lg font-extrabold text-slate-800 sm:text-xl">{title}</h3>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full divide-y divide-slate-200 text-left">
          <thead>
            <tr className="text-xs uppercase tracking-[0.16em] text-slate-400">
              <th className="pb-3 pr-4 font-semibold">Jobs</th>
              <th className="pb-3 pr-4 font-semibold">Company</th>
              <th className="pb-3 pr-4 font-semibold">Category</th>
              <th className="pb-3 pr-4 font-semibold">Location</th>
              <th className="pb-3 pr-4 font-semibold">Status</th>
              <th className="pb-3 pr-4 font-semibold">Date</th>
              <th className="pb-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {jobs.length ? (
              jobs.map((job) => (
                <tr key={job.id} className="align-top text-sm text-slate-600">
                  <td className="py-4 pr-4">
                    <p className="font-semibold text-slate-800">{job.title}</p>
                  </td>
                  <td className="py-4 pr-4">{job.company}</td>
                  <td className="py-4 pr-4">{job.category}</td>
                  <td className="py-4 pr-4">{job.location}</td>
                  <td className="py-4 pr-4">
                    <JobStatusBadge status={job.status} />
                  </td>
                  <td className="py-4 pr-4">{formatDate(job.createdAt)}</td>
                  <td className="py-4">{actions ? actions(job) : <span className="text-slate-400">-</span>}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="py-8 text-center text-sm text-slate-500">
                  No jobs available yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CompaniesTable({
  title,
  subtitle,
  companies,
  actions
}: {
  title: string;
  subtitle: string;
  companies: DashboardCompanyRow[];
  actions?: (company: DashboardCompanyRow) => React.ReactNode;
}) {
  return (
    <div className="rounded-[26px] border border-slate-100 bg-[#f6fffd] p-4 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:p-6">
      <div>
        <h3 className="text-lg font-extrabold text-slate-800 sm:text-xl">{title}</h3>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="min-w-[720px] w-full divide-y divide-slate-200 text-left">
          <thead>
            <tr className="text-xs uppercase tracking-[0.16em] text-slate-400">
              <th className="pb-3 pr-4 font-semibold">Company</th>
              <th className="pb-3 pr-4 font-semibold">Location</th>
              <th className="pb-3 pr-4 font-semibold">Website</th>
              <th className="pb-3 pr-4 font-semibold">Status</th>
              <th className="pb-3 pr-4 font-semibold">Date</th>
              <th className="pb-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {companies.length ? (
              companies.map((company) => (
                <tr key={company.id} className="align-top text-sm text-slate-600">
                  <td className="py-4 pr-4">
                    <p className="font-semibold text-slate-800">{company.name}</p>
                    {company.description ? <p className="mt-1 max-w-sm text-xs text-slate-500">{company.description}</p> : null}
                  </td>
                  <td className="py-4 pr-4">{company.location}</td>
                  <td className="py-4 pr-4">{company.website || "-"}</td>
                  <td className="py-4 pr-4">
                    <CompanyStatusBadge status={company.status} />
                  </td>
                  <td className="py-4 pr-4">{formatDate(company.createdAt)}</td>
                  <td className="py-4">{actions ? actions(company) : <span className="text-slate-400">-</span>}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-8 text-center text-sm text-slate-500">
                  No companies available yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function splitLines(value: string) {
  return value
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function OverviewHero({
  title,
  subtitle,
  eyebrow,
  highlights,
  roleTag,
  roleLabel
}: {
  title: string;
  subtitle: string;
  eyebrow: string;
  highlights: { label: string; value: string; icon: React.ReactNode }[];
  roleTag: string;
  roleLabel: string;
}) {
  return (
    <div className="overflow-hidden rounded-[30px] border border-[#d8efe9] bg-[linear-gradient(135deg,#effcf8_0%,#f8fffd_58%,#ffffff_100%)] p-5 shadow-[0_24px_60px_rgba(15,23,42,0.06)] sm:p-7">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0f8e78]">{eyebrow}</p>
          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-slate-900 sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">{subtitle}</p>
        </div>

        <div className="flex flex-col gap-3 self-start rounded-[24px] border border-white/80 bg-white/90 p-4 shadow-[0_14px_30px_rgba(15,23,42,0.06)] sm:min-w-[240px]">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#103942] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
            <ShieldCheck className="h-3.5 w-3.5" />
            {roleTag}
          </span>
          <div>
            <p className="text-sm text-slate-500">Workspace</p>
            <p className="text-xl font-extrabold text-slate-900">{roleLabel}</p>
          </div>
          <div className="h-px bg-slate-100" />
          <p className="text-sm leading-6 text-slate-500">Soft glass cards, quick actions, and responsive activity panels keep this dashboard easy to scan on every screen.</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.label} className="rounded-[24px] border border-white/70 bg-white/85 p-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-slate-400">{item.label}</p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900">{item.value}</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#dff8f1] text-[#103942]">{item.icon}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardPageSection() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, hydrated } = useAppSelector((state) => state.auth);
  const { data, isLoading, refetch } = useGetDashboardSummaryQuery(undefined, {
    skip: !user
  });
  const { data: categories = [] } = useGetCategoriesQuery(undefined, {
    skip: user?.role !== "employer"
  });
  const { data: employerJobs = [] } = useGetEmployerJobsQuery(undefined, {
    skip: user?.role !== "employer"
  });
  const { data: employerCompaniesRows = [], refetch: refetchEmployerCompanies } = useGetEmployerCompaniesQuery(undefined, {
    skip: user?.role !== "employer"
  });
  const { data: adminJobs = [] } = useGetAdminJobsQuery(undefined, {
    skip: user?.role !== "admin"
  });
  const { data: adminCompanies = [] } = useGetAdminCompaniesQuery(undefined, {
    skip: user?.role !== "admin"
  });
  const [createCompany, { isLoading: isCreatingCompany }] = useCreateCompanyMutation();
  const [createJob, { isLoading: isCreatingJob }] = useCreateJobMutation();
  const [updateCompanyStatus, { isLoading: isUpdatingCompanyStatus }] = useUpdateCompanyStatusMutation();
  const [deleteCompany, { isLoading: isDeletingCompany }] = useDeleteCompanyMutation();
  const [updateJobStatus, { isLoading: isUpdatingStatus }] = useUpdateJobStatusMutation();
  const [deleteJob, { isLoading: isDeletingJob }] = useDeleteJobMutation();
  const [companyForm, setCompanyForm] = useState<CompanyFormState>(initialCompanyForm);
  const [jobForm, setJobForm] = useState<JobFormState>(initialJobForm);
  const [latestCreatedCompany, setLatestCreatedCompany] = useState<DashboardCompanyRow | null>(null);

  useEffect(() => {
    if (hydrated && !user) {
      router.push("/login");
    }
  }, [hydrated, router, user]);

  useEffect(() => {
    if (data?.role === "employer" && data.summary.companies?.length && !jobForm.companyId) {
      setJobForm((current) => ({
        ...current,
        companyId: data.summary.companies?.[0]?.id ?? "",
        categoryId: current.categoryId || categories[0]?.id || ""
      }));
    }
  }, [categories, data, jobForm.companyId]);

  useEffect(() => {
    if (categories.length && !jobForm.categoryId) {
      setJobForm((current) => ({
        ...current,
        categoryId: categories[0]?.id ?? ""
      }));
    }
  }, [categories, jobForm.categoryId]);

  function notify(title: string, tone: "success" | "error" | "info") {
    dispatch(addToast({ id: crypto.randomUUID(), title, tone }));
  }

  function getErrorMessage(error: unknown) {
    if (!error || typeof error !== "object") return "Something went wrong";
    const value = error as { data?: { message?: string | { message?: string } } };
    const message = value.data?.message;

    if (typeof message === "string") return message;
    if (message && typeof message === "object" && "message" in message && typeof message.message === "string") {
      return message.message;
    }

    return "Something went wrong";
  }

  async function handleCreateJob(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await createJob({
        title: jobForm.title,
        shortDescription: jobForm.shortDescription,
        descriptions: splitLines(jobForm.descriptions),
        responsibilities: splitLines(jobForm.responsibilities),
        skills: splitLines(jobForm.skills),
        tags: splitLines(jobForm.tags),
        employmentType: jobForm.employmentType,
        experienceLevel: jobForm.experienceLevel,
        degree: jobForm.degree,
        salaryMin: Number(jobForm.salaryMin),
        salaryMax: Number(jobForm.salaryMax),
        currency: jobForm.currency,
        location: jobForm.location,
        workplaceMode: jobForm.workplaceMode,
        categoryId: jobForm.categoryId,
        companyId: jobForm.companyId
      }).unwrap();

      notify("Job submitted. Admin approve korle eta public jobs-e dekhabe.", "success");
      setJobForm((current) => ({
        ...initialJobForm,
        companyId: current.companyId,
        categoryId: current.categoryId
      }));
      refetch();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  }

  async function handleCreateCompany(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const createdCompany = await createCompany({
        name: companyForm.name,
        logoText: companyForm.logoText || undefined,
        website: companyForm.website || undefined,
        location: companyForm.location || undefined,
        description: companyForm.description || undefined
      }).unwrap();

      setLatestCreatedCompany(createdCompany);
      notify("Company create successful. Own Company page-e niye jacchi, ekhane status dekhte parbe.", "success");
      setCompanyForm(initialCompanyForm);
      router.push("/dashboard/own-company");
      refetchEmployerCompanies();
      refetch();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  }

  async function handleApprove(jobId: string) {
    try {
      await updateJobStatus({ id: jobId, status: "published" }).unwrap();
      notify("Job approved. Public recent jobs section-e show korbe.", "success");
      refetch();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  }

  async function handleRejectJob(jobId: string) {
    try {
      await updateJobStatus({ id: jobId, status: "closed" }).unwrap();
      notify("Job rejected.", "success");
      refetch();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  }

  async function handleDeleteJob(jobId: string) {
    try {
      await deleteJob(jobId).unwrap();
      notify("Job deleted.", "success");
      refetch();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  }

  async function handleApproveCompany(companyId: string) {
    try {
      await updateCompanyStatus({ id: companyId, status: "approved" }).unwrap();
      notify("Company approved. Employer own company section-e dekhte parbe.", "success");
      refetch();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  }

  async function handleRejectCompany(companyId: string) {
    try {
      await updateCompanyStatus({ id: companyId, status: "rejected" }).unwrap();
      notify("Company rejected.", "success");
      refetch();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  }

  async function handleDeleteCompany(companyId: string) {
    try {
      await deleteCompany(companyId).unwrap();
      notify("Company deleted.", "success");
      refetch();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  }

  if (!hydrated || isLoading || !data) {
    return (
      <section className="min-h-screen bg-[#f5fbfa] px-3 py-4 sm:px-4 sm:py-6 md:px-6">
        <div className="mx-auto min-h-[calc(100vh-32px)] rounded-[24px] bg-white p-6 shadow-[0_25px_60px_rgba(15,23,42,0.08)] sm:min-h-[calc(100vh-48px)] sm:rounded-[28px] sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Dashboard</p>
          <h1 className="mt-4 text-4xl font-extrabold text-slate-800">Loading your workspace...</h1>
        </div>
      </section>
    );
  }

  const dashboardTitle =
    data.role === "candidate"
      ? "Candidate Dashboard"
      : data.role === "employer"
        ? "Employer Dashboard"
        : "Admin Dashboard";

  const isCreateCompanyView = pathname === "/dashboard/create-company";
  const isOwnCompanyView = pathname === "/dashboard/own-company";
  const currentSection = pathname === "/dashboard" ? "dashboard" : pathname.replace("/dashboard/", "");

  const menuItems: MenuItem[] =
    data.role === "candidate"
      ? [
          { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="h-4 w-4" />, active: pathname === "/dashboard" },
          { label: "Favorites", href: "/dashboard/favorites", icon: <Heart className="h-4 w-4" />, active: currentSection === "favorites" },
          { label: "Applications", href: "/dashboard/applications", icon: <FileText className="h-4 w-4" />, active: currentSection === "applications" },
          { label: "Profile", href: "/dashboard/profile", icon: <UserRound className="h-4 w-4" />, active: currentSection === "profile" },
          { label: "Settings", href: "/dashboard/settings", icon: <Settings className="h-4 w-4" />, active: currentSection === "settings" }
        ]
      : data.role === "employer"
        ? [
            { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="h-4 w-4" />, active: pathname === "/dashboard" },
            { label: "Create Company", href: "/dashboard/create-company", icon: <Building2 className="h-4 w-4" />, active: isCreateCompanyView },
            { label: "Own Company", href: "/dashboard/own-company", icon: <Building2 className="h-4 w-4" />, active: isOwnCompanyView },
            { label: "Applicants", href: "/dashboard/applicants", icon: <Users className="h-4 w-4" />, active: currentSection === "applicants" },
            { label: "Post Job", href: "/dashboard/post-job", icon: <BriefcaseBusiness className="h-4 w-4" />, active: currentSection === "post-job" },
            { label: "My Jobs", href: "/dashboard/my-jobs", icon: <FileText className="h-4 w-4" />, active: currentSection === "my-jobs" },
            { label: "Settings", href: "/dashboard/settings", icon: <Settings className="h-4 w-4" />, active: currentSection === "settings" }
          ]
        : [
            { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="h-4 w-4" />, active: pathname === "/dashboard" },
            { label: "Manage Companies", href: "/dashboard/manage-companies", icon: <Building2 className="h-4 w-4" />, active: currentSection === "manage-companies" },
            { label: "Users", href: "/dashboard/users", icon: <Users className="h-4 w-4" />, active: currentSection === "users" },
            { label: "Reports", href: "/dashboard/reports", icon: <FileText className="h-4 w-4" />, active: currentSection === "reports" },
            { label: "Jobs", href: "/dashboard/jobs", icon: <BriefcaseBusiness className="h-4 w-4" />, active: currentSection === "jobs" },
            { label: "Settings", href: "/dashboard/settings", icon: <Settings className="h-4 w-4" />, active: currentSection === "settings" }
          ];

  const primaryItems =
    data.role === "candidate"
      ? data.summary.recentApplications ?? []
      : data.role === "employer"
        ? data.summary.recentApplications ?? []
        : data.summary.recentUsers ?? [];

  const chartValues = data.summary.cards.map((item) => item.value * 8 + 20);
  const extendedChartValues = [...chartValues, ...chartValues].slice(0, 7);
  const accentDots = ["bg-[#58d8c1]", "bg-[#ff5c65]", "bg-[#a5de58]", "bg-[#58d8c1]"];
  const employerCompanies = data.summary.companies ?? [];
  const ownCompanies = data.summary.ownCompanies ?? [];
  const visibleOwnCompanies =
    employerCompaniesRows.length > 0
      ? employerCompaniesRows
      : latestCreatedCompany
        ? [latestCreatedCompany, ...ownCompanies.filter((company) => company.id !== latestCreatedCompany.id)]
        : ownCompanies;
  const overviewHighlightCards =
    data.role === "employer"
      ? [
          { label: "Open Roles", value: String(employerJobs.length), icon: <BriefcaseBusiness className="h-5 w-5" /> },
          { label: "Companies", value: String(visibleOwnCompanies.length), icon: <Building2 className="h-5 w-5" /> },
          { label: "Applicants", value: String((data.summary.recentApplications ?? []).length), icon: <Users className="h-5 w-5" /> },
          { label: "Approval Queue", value: String(employerJobs.filter((job) => job.status === "pending").length), icon: <Clock3 className="h-5 w-5" /> }
        ]
      : data.role === "admin"
        ? [
            { label: "Jobs To Review", value: String(adminJobs.filter((job) => job.status !== "published").length), icon: <FileText className="h-5 w-5" /> },
            { label: "Companies", value: String(adminCompanies.length), icon: <Building2 className="h-5 w-5" /> },
            { label: "Users", value: String((data.summary.recentUsers ?? []).length), icon: <Users className="h-5 w-5" /> },
            { label: "Active Monitor", value: String(data.summary.cards[0]?.value ?? 0), icon: <ShieldCheck className="h-5 w-5" /> }
          ]
        : [
            { label: "Applications", value: String((data.summary.recentApplications ?? []).length), icon: <Send className="h-5 w-5" /> },
            { label: "Favorites", value: String(data.summary.cards[0]?.value ?? 0), icon: <Heart className="h-5 w-5" /> },
            { label: "Profile Score", value: `${Math.min(100, 52 + (data.summary.cards[1]?.value ?? 0) * 8)}%`, icon: <BadgeCheck className="h-5 w-5" /> },
            { label: "Weekly Views", value: String(data.summary.cards[2]?.value ?? 0), icon: <Eye className="h-5 w-5" /> }
          ];
  const overviewEyebrow =
    data.role === "employer" ? "Hiring command center" : data.role === "admin" ? "Platform command center" : "Career progress snapshot";
  const overviewTitle =
    data.role === "employer"
      ? `Build your hiring pipeline faster, ${data.profile.fullName.split(" ")[0]}`
      : data.role === "admin"
        ? `Keep the marketplace healthy and moving`
        : `Track your applications and keep momentum`;
  const overviewSubtitle =
    data.role === "employer"
      ? "Your dashboard now follows the reference design with soft mint cards, quick numbers, and mobile-friendly content blocks for company, jobs, and applicants."
      : data.role === "admin"
        ? "Review employer activity, moderate companies, and stay on top of approvals from one responsive workspace that scales neatly from phone to desktop."
        : "Saved jobs, application activity, and profile progress are grouped into compact cards so the candidate experience feels focused and easy to scan.";
  const spotlightCards =
    data.role === "employer"
      ? [
          {
            title: "Hiring Pulse",
            value: `${employerJobs.filter((job) => job.status === "published").length} live jobs`,
            text: "Published roles and pending approvals stay visible without hunting through tables.",
            icon: <TrendingUp className="h-5 w-5" />
          },
          {
            title: "Company Status",
            value: `${visibleOwnCompanies.filter((company) => company.status === "approved").length} approved`,
            text: "Company approvals are surfaced early so posting flow feels predictable on mobile too.",
            icon: <BadgeCheck className="h-5 w-5" />
          }
        ]
      : data.role === "admin"
        ? [
            {
              title: "Moderation Queue",
              value: `${adminJobs.filter((job) => job.status === "pending").length} pending jobs`,
              text: "Jobs and company approvals are one tap away, with large action buttons for smaller screens.",
              icon: <ShieldCheck className="h-5 w-5" />
            },
            {
              title: "Platform Coverage",
              value: `${adminCompanies.filter((company) => company.status === "approved").length} approved companies`,
              text: "The overview keeps business growth and review workload in the same visual system.",
              icon: <Activity className="h-5 w-5" />
            }
          ]
        : [
            {
              title: "Application Focus",
              value: `${(data.summary.recentApplications ?? []).length} active entries`,
              text: "Recent applications stay prominent with a feed-like panel inspired by the reference screen.",
              icon: <Target className="h-5 w-5" />
            },
            {
              title: "Visibility Score",
              value: `${Math.min(100, 52 + (data.summary.cards[1]?.value ?? 0) * 8)}% profile ready`,
              text: "Candidate progress is framed as encouraging next steps instead of dense admin-style tables.",
              icon: <Wallet className="h-5 w-5" />
            }
          ];

  return (
    <section className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(193,244,229,0.55),_transparent_36%),linear-gradient(180deg,#eff8f7_0%,#f8fcfb_100%)] px-3 py-4 sm:px-4 sm:py-6 md:px-6">
      <div className="w-full overflow-hidden rounded-[24px] border border-white/70 bg-white/95 shadow-[0_30px_70px_rgba(15,23,42,0.08)] backdrop-blur sm:rounded-[34px]">
        <div className="grid min-h-[calc(100vh-48px)] gap-0 xl:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="border-b border-slate-100 bg-[linear-gradient(180deg,#edfbf8_0%,#f7fffd_100%)] p-4 sm:p-5 xl:border-b-0 xl:border-r">
            <Link href="/" className="flex items-center gap-3 rounded-2xl px-2 py-3 transition hover:bg-white/70">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#8fdc6c] bg-white">
                <div className="h-4 w-4 rounded-full bg-[#8fdc6c]" />
              </div>
              <div>
                <p className="text-lg font-extrabold uppercase tracking-[0.08em] text-slate-800">Job Portal</p>
                <p className="text-xs text-slate-500">{dashboardTitle}</p>
              </div>
            </Link>

            <div className="mt-6 hidden h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm xl:flex">
              <LayoutDashboard className="h-5 w-5" />
            </div>

            <nav className="mt-6 flex gap-2 overflow-x-auto pb-1 xl:block xl:space-y-1 xl:overflow-visible xl:pb-0">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex shrink-0 items-center gap-3 whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-semibold transition xl:shrink xl:whitespace-normal ${
                    item.active ? "bg-[#d8f4ee] text-[#0f3c45]" : "text-slate-600 hover:bg-white/70"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            <div className="mt-8 rounded-[24px] border border-white/80 bg-white/90 p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Logged In As</p>
              <p className="mt-3 text-base font-extrabold text-slate-800">{data.profile.fullName}</p>
              <p className="mt-1 text-sm capitalize text-slate-500">{data.role}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {data.shortcuts.map((item) => (
                  <span key={item} className="rounded-full bg-[#eefaf7] px-3 py-2 text-[11px] font-semibold text-[#106b60]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          <div className="p-4 sm:p-5 md:p-6 xl:p-7">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <div className="flex h-11 w-full items-center gap-3 rounded-full bg-[#f1fbf8] px-4 text-slate-400 sm:max-w-[320px]">
                  <Search className="h-4 w-4" />
                  <span className="text-sm">Search</span>
                </div>
                <div className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 lg:flex lg:items-center lg:gap-2">
                  <span>Home</span>
                  <ChevronRight className="h-3 w-3" />
                  <span>{dashboardTitle}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start sm:gap-4 lg:self-auto">
                <button type="button" className="relative text-slate-500">
                  <Mail className="h-5 w-5" />
                  <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#ff5c65]" />
                </button>
                <button type="button" className="relative text-slate-500">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#ff5c65]" />
                </button>
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-bold text-slate-800">{data.profile.fullName}</p>
                  <p className="text-xs capitalize text-slate-500">{data.role}</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-slate-200 bg-white text-slate-700">
                  <UserRound className="h-5 w-5" />
                </div>
              </div>
            </div>

            {currentSection === "dashboard" ? (
              <div className="mt-6 space-y-5">
                <OverviewHero
                  title={overviewTitle}
                  subtitle={overviewSubtitle}
                  eyebrow={overviewEyebrow}
                  highlights={overviewHighlightCards}
                  roleTag={data.role}
                  roleLabel={dashboardTitle}
                />

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {data.summary.cards.map((card, index) => (
                    <div
                      key={card.label}
                      className="rounded-[24px] border border-slate-100 bg-[linear-gradient(180deg,#f6fffd_0%,#ffffff_100%)] p-5 shadow-[0_18px_40px_rgba(15,23,42,0.05)]"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-2xl font-extrabold text-slate-800 sm:text-3xl">{card.value}</p>
                          <p className="mt-2 text-sm font-semibold text-slate-500">{card.label}</p>
                        </div>
                        <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${accentDots[index % accentDots.length]}`}>
                          <div className="h-2.5 w-2.5 rounded-full bg-white" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {currentSection === "dashboard" ? (
              <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_340px]">
                <SalesChart values={extendedChartValues.length ? extendedChartValues : [120, 210, 180, 170, 260, 220, 300]} />
                <ActivityTable
                  title={data.role === "admin" ? "Recent Users" : data.role === "employer" ? "Top Applicants" : "Recent Applications"}
                  items={primaryItems}
                  emptyText="Ei section-e relevant recent activity show korbe."
                />
              </div>
            ) : null}

            {currentSection === "dashboard" ? (
              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                {spotlightCards.map((item) => (
                  <div key={item.title} className="rounded-[26px] border border-slate-100 bg-[#f6fffd] p-5 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">{item.title}</p>
                        <p className="mt-3 text-2xl font-extrabold text-slate-900">{item.value}</p>
                        <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">{item.text}</p>
                      </div>
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#103942] shadow-sm">{item.icon}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {data.role === "employer" && currentSection === "post-job" ? (
              <div className="mt-5">
                <form onSubmit={handleCreateJob} className="rounded-[26px] border border-slate-100 bg-[#f6fffd] p-4 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-800 sm:text-xl">Post A New Job</h3>
                      <p className="text-sm text-slate-500">Employer dashboard theke submit korle admin approval er por eta public section-e show korbe.</p>
                    </div>
                    <span className="rounded-full bg-[#dff8f1] px-3 py-2 text-xs font-semibold text-[#0f8e78]">Employer Flow</span>
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Job title" value={jobForm.title} onChange={(event) => setJobForm((current) => ({ ...current, title: event.target.value }))} required />
                    <select className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" value={jobForm.companyId} onChange={(event) => setJobForm((current) => ({ ...current, companyId: event.target.value }))} required>
                      <option value="">Select company</option>
                      {employerCompanies.map((company) => (
                        <option key={company.id} value={company.id}>
                          {company.title}
                        </option>
                      ))}
                    </select>
                    <select className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" value={jobForm.categoryId} onChange={(event) => setJobForm((current) => ({ ...current, categoryId: event.target.value }))} required>
                      <option value="">Select category</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                    <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Location" value={jobForm.location} onChange={(event) => setJobForm((current) => ({ ...current, location: event.target.value }))} required />
                    <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Employment type" value={jobForm.employmentType} onChange={(event) => setJobForm((current) => ({ ...current, employmentType: event.target.value }))} required />
                    <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Experience level" value={jobForm.experienceLevel} onChange={(event) => setJobForm((current) => ({ ...current, experienceLevel: event.target.value }))} required />
                    <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Degree" value={jobForm.degree} onChange={(event) => setJobForm((current) => ({ ...current, degree: event.target.value }))} required />
                    <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Workplace mode" value={jobForm.workplaceMode} onChange={(event) => setJobForm((current) => ({ ...current, workplaceMode: event.target.value }))} required />
                    <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Salary min" type="number" value={jobForm.salaryMin} onChange={(event) => setJobForm((current) => ({ ...current, salaryMin: event.target.value }))} required />
                    <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Salary max" type="number" value={jobForm.salaryMax} onChange={(event) => setJobForm((current) => ({ ...current, salaryMax: event.target.value }))} required />
                  </div>

                  <textarea className="mt-4 min-h-24 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Short description" value={jobForm.shortDescription} onChange={(event) => setJobForm((current) => ({ ...current, shortDescription: event.target.value }))} required />
                  <textarea className="mt-4 min-h-24 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Descriptions (new line or comma separated)" value={jobForm.descriptions} onChange={(event) => setJobForm((current) => ({ ...current, descriptions: event.target.value }))} required />
                  <textarea className="mt-4 min-h-24 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Responsibilities (new line or comma separated)" value={jobForm.responsibilities} onChange={(event) => setJobForm((current) => ({ ...current, responsibilities: event.target.value }))} required />
                  <textarea className="mt-4 min-h-24 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Skills (new line or comma separated)" value={jobForm.skills} onChange={(event) => setJobForm((current) => ({ ...current, skills: event.target.value }))} required />
                  <textarea className="mt-4 min-h-20 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Tags (comma separated)" value={jobForm.tags} onChange={(event) => setJobForm((current) => ({ ...current, tags: event.target.value }))} required />

                  <button type="submit" disabled={isCreatingJob || !employerCompanies.length} className="mt-4 rounded-2xl bg-[#103942] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
                    {isCreatingJob ? "Submitting..." : "Submit For Approval"}
                  </button>
                </form>
              </div>
            ) : null}

            {data.role === "employer" && currentSection === "my-jobs" ? (
              <div className="mt-5">
                <JobsTable
                  title="Your Posted Jobs"
                  subtitle="Pending jobs admin approve korle Recent Jobs Available section-e live dekhabe."
                  jobs={employerJobs}
                  actions={(job) => (
                    <Link href={job.status === "published" ? "/jobs" : "/dashboard/my-jobs"} className="rounded-full bg-[#dff8f1] px-3 py-2 text-xs font-semibold text-[#0f8e78]" >
                      {job.status === "published" ? "Visible" : "Waiting"}
                    </Link>
                  )}
                />
              </div>
            ) : null}

            {data.role === "employer" && isCreateCompanyView ? (
              <div className="mt-5">
                <form onSubmit={handleCreateCompany} className="rounded-[26px] border border-slate-100 bg-[#f6fffd] p-4 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-800 sm:text-xl">Create Company</h3>
                      <p className="text-sm text-slate-500">Company submit korle admin dashboard theke approve dite hobe. Approve hole `Own Company` menu-te show korbe.</p>
                    </div>
                    <span className="rounded-full bg-[#dff8f1] px-3 py-2 text-xs font-semibold text-[#0f8e78]">Company Flow</span>
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Company name" value={companyForm.name} onChange={(event) => setCompanyForm((current) => ({ ...current, name: event.target.value }))} required />
                    <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Logo text" value={companyForm.logoText} onChange={(event) => setCompanyForm((current) => ({ ...current, logoText: event.target.value }))} />
                    <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Website" value={companyForm.website} onChange={(event) => setCompanyForm((current) => ({ ...current, website: event.target.value }))} />
                    <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Location" value={companyForm.location} onChange={(event) => setCompanyForm((current) => ({ ...current, location: event.target.value }))} />
                  </div>
                  <textarea className="mt-4 min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Company description" value={companyForm.description} onChange={(event) => setCompanyForm((current) => ({ ...current, description: event.target.value }))} />
                  <button type="submit" disabled={isCreatingCompany} className="mt-4 rounded-2xl bg-[#103942] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
                    {isCreatingCompany ? "Submitting..." : "Submit Company"}
                  </button>
                </form>
              </div>
            ) : null}

            {data.role === "employer" && isOwnCompanyView ? (
              <div className="mt-5">
                <CompaniesTable
                  title="Own Company"
                  subtitle="Admin approve korle ekhane approved status dekhte parbe. Pending thakle wait korte hobe."
                  companies={visibleOwnCompanies}
                  actions={(company) =>
                    company.status === "approved" ? (
                      <span className="text-xs font-semibold text-[#0f8e78]">Ready for job post</span>
                    ) : (
                      <span className="text-xs font-semibold text-slate-400">Waiting for admin</span>
                    )
                  }
                />
              </div>
            ) : null}

            {data.role === "employer" && currentSection === "applicants" ? (
              <ActivityTable title="Applicants" items={data.summary.recentApplications ?? []} emptyText="Applicants content ekhane dekhabe." />
            ) : null}

            {data.role === "employer" && currentSection === "jobs" ? (
              <JobsTable title="Your Posted Jobs" subtitle="Employer jobs content ekhane dekhabe." jobs={employerJobs} />
            ) : null}

            {data.role === "employer" && currentSection === "settings" ? (
              <SectionPanel title="Employer Settings" description="Ei route-e sudhu employer settings content dekhabe." />
            ) : null}

            {data.role === "candidate" && currentSection === "favorites" ? (
              <SectionPanel title="Favorites" description="Saved jobs, quick compare notes, ar revisit korar shortlist ekhane responsive card layout-e dekhabe." />
            ) : null}

            {data.role === "candidate" && currentSection === "applications" ? (
              <ActivityTable title="Applications" items={data.summary.recentApplications ?? []} emptyText="Applications content ekhane dekhabe." />
            ) : null}

            {data.role === "candidate" && currentSection === "profile" ? (
              <SectionPanel title="Profile" description="Candidate profile completion, resume strength, ar recruiter-ready highlights ekhane compact overview hisebe show korbe." />
            ) : null}

            {data.role === "candidate" && currentSection === "settings" ? (
              <SectionPanel title="Candidate Settings" description="Notification, privacy, ar job alert preferences ekhane clean mobile-first settings block-e thakbe." />
            ) : null}

            {data.role === "admin" && currentSection === "users" ? (
              <ActivityTable title="Users" items={data.summary.recentUsers ?? []} emptyText="Recent user onboarding, account checks, ar moderation-related activity ekhane dekhabe." />
            ) : null}

            {data.role === "admin" && currentSection === "reports" ? (
              <SectionPanel title="Reports" description="Platform trend, moderation health, ar role-wise reporting summary ekhane neat card section-e show korbe." />
            ) : null}

            {data.role === "admin" && currentSection === "jobs" ? (
              <JobsTable
                title="Job Approval Table"
                subtitle="Admin ekhane employer posted jobs approve, reject, delete korte parbe."
                jobs={adminJobs}
                actions={(job) => (
                  <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                    {job.status !== "published" ? (
                      <button
                        type="button"
                        onClick={() => handleApprove(job.id)}
                        disabled={isUpdatingStatus || isDeletingJob}
                        className="w-full rounded-full bg-[#103942] px-4 py-2 text-xs font-semibold text-white disabled:opacity-60 sm:w-auto"
                      >
                        Approve
                      </button>
                    ) : null}
                    {job.status !== "closed" ? (
                      <button
                        type="button"
                        onClick={() => handleRejectJob(job.id)}
                        disabled={isUpdatingStatus || isDeletingJob}
                        className="w-full rounded-full bg-[#fee2e2] px-4 py-2 text-xs font-semibold text-[#b91c1c] disabled:opacity-60 sm:w-auto"
                      >
                        Reject
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => handleDeleteJob(job.id)}
                      disabled={isUpdatingStatus || isDeletingJob}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 disabled:opacity-60 sm:w-auto"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                )}
              />
            ) : null}

            {data.role === "admin" && currentSection === "manage-companies" ? (
              <CompaniesTable
                title="Manage Companies"
                subtitle="Admin ekhane company approve, reject, delete korte parbe."
                companies={adminCompanies}
                actions={(company) => (
                  <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                    {company.status !== "approved" ? (
                      <button
                        type="button"
                        onClick={() => handleApproveCompany(company.id)}
                        disabled={isUpdatingCompanyStatus || isDeletingCompany}
                        className="w-full rounded-full bg-[#103942] px-4 py-2 text-xs font-semibold text-white disabled:opacity-60 sm:w-auto"
                      >
                        Approve
                      </button>
                    ) : null}
                    {company.status !== "rejected" ? (
                      <button
                        type="button"
                        onClick={() => handleRejectCompany(company.id)}
                        disabled={isUpdatingCompanyStatus || isDeletingCompany}
                        className="w-full rounded-full bg-[#fee2e2] px-4 py-2 text-xs font-semibold text-[#b91c1c] disabled:opacity-60 sm:w-auto"
                      >
                        Reject
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => handleDeleteCompany(company.id)}
                      disabled={isUpdatingCompanyStatus || isDeletingCompany}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 disabled:opacity-60 sm:w-auto"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                )}
              />
            ) : null}

            {data.role === "admin" && currentSection === "settings" ? (
              <SectionPanel title="Admin Settings" description="Access controls, workflow preferences, ar review defaults ekhane maintain kora jabe responsive settings panel diye." />
            ) : null}

            {currentSection === "dashboard" ? (
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <QuickTile icon={<ArrowDownToLine className="h-8 w-8 text-[#1f2235]" />} title="Updates" text={data.summary.tips[0] ?? "Latest role-based update ekhane show hocche."} />
              <QuickTile icon={<CircleDollarSign className="h-8 w-8 text-[#58d8c1]" />} title="Channel" text={data.summary.tips[1] ?? "Activity channel eta theke monitor korte parbe."} />
              <QuickTile
                icon={<MapPin className="h-8 w-8 text-[#a5de58]" />}
                title="Locations"
                text={
                  data.role === "employer"
                    ? "Company locations ar active hiring spots ekhane reflect korbe."
                    : data.role === "admin"
                      ? "Approved ar pending job locations table-er sathe cross-check korte parbe."
                      : "Relevant job or platform locations quick glance-e dekhte parbe."
                }
              />
              <QuickTile icon={<Sparkles className="h-8 w-8 text-[#ff5c65]" />} title="Highlights" text={data.summary.tips[2] ?? "Important summary highlight ekhane visible thakbe."} />
            </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
