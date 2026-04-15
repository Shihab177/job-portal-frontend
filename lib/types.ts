export type NavItem = {
  label: string;
  href: string;
};

export type Job = {
  id: string;
  slug: string;
  title: string;
  company: string;
  category: string;
  schedule: string;
  salary: string;
  location: string;
  postedAgo: string;
  color: string;
  shortDescription: string;
  description: string[];
  responsibilities: string[];
  skills: string[];
  tags: string[];
  overview: { label: string; value: string }[];
  status?: JobStatus;
  createdAt?: string;
};

export type JobStatus = "pending" | "draft" | "published" | "closed";
export type CompanyStatus = "pending" | "approved" | "rejected";

export type CategoryItem = {
  title: string;
  count: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  title: string;
};

export type BlogItem = {
  type: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
};

export type CompanyCard = {
  name: string;
  openJobs: string;
  description: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type HomePageData = {
  jobs: Job[];
  categories: CategoryItem[];
  testimonials: Testimonial[];
  blogs: BlogItem[];
  partnerLogos: string[];
};

export type JobsPageData = {
  jobs: Job[];
  topCompanies: CompanyCard[];
};

export type JobDetailsData = {
  job: Job;
  related: Job[];
};

export type AboutPageData = {
  faqs: FAQItem[];
  blogs: BlogItem[];
  aboutFeatures: string[];
};

export type ContactPageData = {
  contactCards: { title: string; detail: string }[];
  partnerLogos: string[];
};

export type UserRole = "admin" | "candidate" | "employer";

export type AuthUser = {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  role: UserRole;
};

export type DashboardListItem = {
  id: string;
  title: string;
  company: string;
  meta: string;
};

export type DashboardCompanyOption = {
  id: string;
  title: string;
  meta: string;
};

export type DashboardCompanyRow = {
  id: string;
  name: string;
  location: string;
  website?: string;
  description?: string;
  status: CompanyStatus;
  createdAt: string;
};

export type DashboardJobRow = {
  id: string;
  title: string;
  company: string;
  category: string;
  status: JobStatus;
  location: string;
  createdAt: string;
};

export type DashboardCard = {
  label: string;
  value: number;
  tone: "brand" | "emerald" | "amber" | "sky";
};

export type DashboardSummary = {
  role: UserRole;
  profile: AuthUser;
  shortcuts: string[];
  summary: {
    cards: DashboardCard[];
    recentSavedJobs?: DashboardListItem[];
    recentApplications?: DashboardListItem[];
    recentJobs?: DashboardListItem[];
    recentUsers?: DashboardListItem[];
    companies?: DashboardCompanyOption[];
    ownCompanies?: DashboardCompanyRow[];
    managedJobs?: DashboardJobRow[];
    adminJobs?: DashboardJobRow[];
    userBreakdown?: { label: string; value: number }[];
    contentBreakdown?: { label: string; value: number }[];
    tips: string[];
  };
};
