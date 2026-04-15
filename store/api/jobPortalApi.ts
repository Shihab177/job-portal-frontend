"use client";

import { BaseQueryFn, FetchArgs, FetchBaseQueryError, createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "@/store";
import {
  AboutPageData,
  AuthUser,
  BlogItem,
  CategoryItem,
  CompanyStatus,
  CompanyCard,
  ContactPageData,
  DashboardCompanyRow,
  DashboardCompanyOption,
  DashboardJobRow,
  DashboardSummary,
  FAQItem,
  HomePageData,
  Job,
  JobDetailsData,
  JobsPageData,
  Testimonial
} from "@/lib/types";
import { clearAuthenticatedUser, setAuthenticatedUser } from "@/store/features/authSlice";

type ApiEnvelope<T> = {
  success: boolean;
  data: T;
};

type AuthPayload = {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
};

type BackendCategory = {
  id: string;
  name: string;
  slug: string;
  openJobsCount: number;
};

type BackendCompany = {
  id: string;
  name: string;
  slug: string;
  description: string;
  openJobsCount: number;
  website?: string;
  location?: string;
  status: CompanyStatus;
  createdAt: string;
};

type BackendJob = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  descriptions: string[];
  responsibilities: string[];
  skills: string[];
  tags: string[];
  employmentType: string;
  experienceLevel: string;
  degree: string;
  salaryMin: number;
  salaryMax: number;
  currency: string;
  location: string;
  company: BackendCompany;
  category: BackendCategory;
  status: "pending" | "draft" | "published" | "closed";
  createdAt: string;
};

type BackendBlog = {
  type: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  imageUrl: string;
};

type BackendTestimonial = Testimonial;
type BackendFaq = FAQItem;
type SelectOption = { id: string; name: string };
type CreateJobPayload = {
  title: string;
  shortDescription: string;
  descriptions: string[];
  responsibilities: string[];
  skills: string[];
  tags: string[];
  employmentType: string;
  experienceLevel: string;
  degree: string;
  salaryMin: number;
  salaryMax: number;
  currency: string;
  location: string;
  workplaceMode?: string;
  isFeatured?: boolean;
  categoryId: string;
  companyId: string;
};
type CreateCompanyPayload = {
  name: string;
  logoText?: string;
  description?: string;
  website?: string;
  location?: string;
};

const palette = [
  "from-orange-500 via-blue-500 to-pink-500",
  "from-pink-500 via-yellow-500 to-cyan-500",
  "from-orange-500 via-lime-500 to-sky-500",
  "from-indigo-600 via-sky-500 to-lime-400",
  "from-fuchsia-600 via-orange-500 to-cyan-500",
  "from-amber-500 via-emerald-500 to-sky-500",
  "from-yellow-400 via-red-500 to-pink-600"
];

function hashString(value: string) {
  return value.split("").reduce((acc, item) => acc + item.charCodeAt(0), 0);
}

function formatPostedAgo(createdAt: string) {
  const diffMs = Date.now() - new Date(createdAt).getTime();
  const diffMinutes = Math.max(1, Math.floor(diffMs / (1000 * 60)));

  if (diffMinutes < 60) return `${diffMinutes} min ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} hr ago`;

  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} day ago`;
}

function mapJob(job: BackendJob): Job {
  const hash = hashString(job.slug);
  const color = palette[hash % palette.length];
  const postedAgo = formatPostedAgo(job.createdAt);
  const salary = `$${job.salaryMin}-$${job.salaryMax}`;

  return {
    id: job.id,
    slug: job.slug,
    title: job.title,
    company: job.company.name,
    category: job.category.name,
    schedule: job.employmentType,
    salary,
    location: job.location,
    postedAgo,
    color,
    shortDescription: job.shortDescription,
    status: job.status,
    createdAt: job.createdAt,
    description: job.descriptions,
    responsibilities: job.responsibilities,
    skills: job.skills,
    tags: job.tags.map((tag) => tag.replace(/-/g, " ")),
    overview: [
      { label: "Job Title", value: job.title },
      { label: "Job Type", value: job.employmentType },
      { label: "Category", value: job.category.name },
      { label: "Experience", value: job.experienceLevel },
      { label: "Degree", value: job.degree },
      { label: "Offered Salary", value: salary },
      { label: "Location", value: job.location }
    ]
  };
}

function mapDashboardJobRow(job: BackendJob): DashboardJobRow {
  return {
    id: job.id,
    title: job.title,
    company: job.company.name,
    category: job.category.name,
    status: job.status,
    location: job.location,
    createdAt: job.createdAt
  };
}

function mapCategory(category: BackendCategory): CategoryItem {
  return {
    title: category.name,
    count: `${category.openJobsCount} jobs`
  };
}

function mapCompany(company: BackendCompany): CompanyCard {
  return {
    name: company.name,
    openJobs: `${company.openJobsCount} open jobs`,
    description: company.description
  };
}

function mapBlog(blog: BackendBlog): BlogItem {
  return {
    type: blog.type,
    date: blog.publishedAt,
    title: blog.title,
    excerpt: blog.excerpt,
    image: blog.imageUrl
  };
}

function mapDashboardCompanyRow(company: BackendCompany): DashboardCompanyRow {
  return {
    id: company.id,
    name: company.name,
    location: company.location ?? "Location not set",
    website: company.website,
    description: company.description,
    status: company.status,
    createdAt: company.createdAt
  };
}

const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:3007/api/v1",
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const accessToken = (getState() as RootState).auth.accessToken;

    if (accessToken) {
      headers.set("authorization", `Bearer ${accessToken}`);
    }

    return headers;
  }
});

const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    const refreshResult = await rawBaseQuery(
      {
        url: "/auth/refresh",
        method: "POST"
      },
      api,
      extraOptions
    );

    if (refreshResult.data) {
      const refreshPayload = refreshResult.data as ApiEnvelope<AuthPayload>;
      api.dispatch(
        setAuthenticatedUser({
          user: refreshPayload.data.user,
          accessToken: refreshPayload.data.accessToken
        })
      );
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      api.dispatch(clearAuthenticatedUser());
    }
  }

  return result;
};

export const jobPortalApi = createApi({
  reducerPath: "jobPortalApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["CurrentUser", "Jobs", "Companies"],
  endpoints: (builder) => ({
    getHomePage: builder.query<HomePageData, void>({
      query: () => "/content/home",
      transformResponse: (response: ApiEnvelope<{
        featuredJobs: BackendJob[];
        categories: BackendCategory[];
        testimonials: BackendTestimonial[];
        blogs: BackendBlog[];
        partnerLogos: string[];
      }>) => ({
        jobs: response.data.featuredJobs.map(mapJob),
        categories: response.data.categories.map(mapCategory),
        testimonials: response.data.testimonials,
        blogs: response.data.blogs.map(mapBlog),
        partnerLogos: response.data.partnerLogos
      }),
      providesTags: ["Jobs"]
    }),
    getJobsPage: builder.query<JobsPageData, { category?: string } | void>({
      async queryFn(arg, _api, _extraOptions, fetchWithBQ) {
        const params = new URLSearchParams();
        params.set("limit", "20");

        if (arg && typeof arg === "object" && arg.category) {
          params.set("category", arg.category);
        }

        const [jobsResponse, companiesResponse] = await Promise.all([
          fetchWithBQ(`/jobs?${params.toString()}`),
          fetchWithBQ("/companies")
        ]);

        if (jobsResponse.error) return { error: jobsResponse.error };
        if (companiesResponse.error) return { error: companiesResponse.error };

        const jobsData = jobsResponse.data as ApiEnvelope<{ items: BackendJob[] }>;
        const companiesData = companiesResponse.data as ApiEnvelope<BackendCompany[]>;

        return {
          data: {
            jobs: jobsData.data.items.map(mapJob),
            topCompanies: companiesData.data.map(mapCompany)
          }
        };
      },
      providesTags: ["Jobs"]
    }),
    getJobBySlug: builder.query<JobDetailsData, string>({
      async queryFn(slug, _api, _extraOptions, fetchWithBQ) {
        const [jobResponse, relatedResponse] = await Promise.all([
          fetchWithBQ(`/jobs/${slug}`),
          fetchWithBQ(`/jobs/${slug}/related`)
        ]);

        if (jobResponse.error) return { error: jobResponse.error };
        if (relatedResponse.error) return { error: relatedResponse.error };

        const jobData = jobResponse.data as ApiEnvelope<BackendJob>;
        const relatedData = relatedResponse.data as ApiEnvelope<BackendJob[]>;

        return {
          data: {
            job: mapJob(jobData.data),
            related: relatedData.data
              .filter((item) => item.slug !== slug)
              .slice(0, 3)
              .map(mapJob)
          }
        };
      },
      providesTags: (_result, _error, slug) => [{ type: "Jobs", id: slug }]
    }),
    getCategories: builder.query<SelectOption[], void>({
      query: () => "/categories",
      transformResponse: (response: ApiEnvelope<Array<{ id: string; name: string }>>) => response.data
    }),
    getCompanies: builder.query<SelectOption[], void>({
      query: () => "/companies",
      transformResponse: (response: ApiEnvelope<Array<{ id: string; name: string }>>) => response.data.map((item) => ({ id: item.id, name: item.name })),
      providesTags: ["Companies"]
    }),
    getAboutPage: builder.query<AboutPageData, void>({
      query: () => "/content/about",
      transformResponse: (response: ApiEnvelope<{
        faqs: BackendFaq[];
        blogs: BackendBlog[];
        aboutFeatures: string[];
      }>) => ({
        faqs: response.data.faqs,
        blogs: response.data.blogs.map(mapBlog),
        aboutFeatures: response.data.aboutFeatures
      })
    }),
    getContactPage: builder.query<ContactPageData, void>({
      query: () => "/content/contact",
      transformResponse: (response: ApiEnvelope<ContactPageData>) => response.data
    }),
    register: builder.mutation<{ email: string; message: string }, { fullName: string; email: string; password: string; phone?: string; role: string }>({
      query: (body) => ({
        url: "/auth/register",
        method: "POST",
        body
      }),
      transformResponse: (response: ApiEnvelope<{ email: string; message: string }>) => response.data
    }),
    verifyEmail: builder.mutation<{ message: string }, { email: string; code: string }>({
      query: (body) => ({
        url: "/auth/verify-email",
        method: "POST",
        body
      }),
      transformResponse: (response: ApiEnvelope<{ message: string }>) => response.data
    }),
    login: builder.mutation<AuthPayload, { email: string; password: string }>({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body
      }),
      transformResponse: (response: ApiEnvelope<AuthPayload>) => response.data,
      invalidatesTags: ["CurrentUser"]
    }),
    logout: builder.mutation<{ message: string }, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST"
      }),
      transformResponse: (response: ApiEnvelope<{ message: string }>) => response.data,
      invalidatesTags: ["CurrentUser"]
    }),
    getCurrentUser: builder.query<AuthUser, void>({
      query: () => "/users/me",
      transformResponse: (response: ApiEnvelope<AuthUser>) => response.data,
      providesTags: ["CurrentUser"]
    }),
    updateProfile: builder.mutation<AuthUser, { fullName: string; phone?: string }>({
      query: (body) => ({
        url: "/users/me",
        method: "PATCH",
        body
      }),
      transformResponse: (response: ApiEnvelope<AuthUser>) => response.data,
      invalidatesTags: ["CurrentUser"]
    }),
    getDashboardSummary: builder.query<DashboardSummary, void>({
      query: () => "/dashboard/summary",
      transformResponse: (response: ApiEnvelope<DashboardSummary>) => response.data,
      providesTags: ["CurrentUser"]
    }),
    createJob: builder.mutation<Job, CreateJobPayload>({
      query: (body) => ({
        url: "/jobs",
        method: "POST",
        body
      }),
      transformResponse: (response: ApiEnvelope<BackendJob>) => mapJob(response.data),
      invalidatesTags: ["CurrentUser", "Jobs"]
    }),
    createCompany: builder.mutation<DashboardCompanyRow, CreateCompanyPayload>({
      query: (body) => ({
        url: "/companies",
        method: "POST",
        body
      }),
      transformResponse: (response: ApiEnvelope<BackendCompany>) => mapDashboardCompanyRow(response.data),
      invalidatesTags: ["CurrentUser", "Companies"]
    }),
    getEmployerCompanies: builder.query<DashboardCompanyRow[], void>({
      query: () => "/companies/employer/list",
      transformResponse: (response: ApiEnvelope<BackendCompany[]>) => response.data.map(mapDashboardCompanyRow),
      providesTags: ["Companies", "CurrentUser"]
    }),
    getAdminCompanies: builder.query<DashboardCompanyRow[], void>({
      query: () => "/companies/admin/list",
      transformResponse: (response: ApiEnvelope<BackendCompany[]>) => response.data.map(mapDashboardCompanyRow),
      providesTags: ["Companies", "CurrentUser"]
    }),
    updateCompanyStatus: builder.mutation<DashboardCompanyRow, { id: string; status: CompanyStatus }>({
      query: ({ id, status }) => ({
        url: `/companies/${id}/status`,
        method: "PATCH",
        body: { status }
      }),
      transformResponse: (response: ApiEnvelope<BackendCompany>) => mapDashboardCompanyRow(response.data),
      invalidatesTags: ["CurrentUser", "Companies"]
    }),
    deleteCompany: builder.mutation<{ id: string; deleted: boolean }, string>({
      query: (id) => ({
        url: `/companies/${id}`,
        method: "DELETE"
      }),
      transformResponse: (response: ApiEnvelope<{ id: string; deleted: boolean }>) => response.data,
      invalidatesTags: ["CurrentUser", "Companies"]
    }),
    getEmployerJobs: builder.query<DashboardJobRow[], void>({
      query: () => "/jobs/employer/list",
      transformResponse: (response: ApiEnvelope<BackendJob[]>) => response.data.map(mapDashboardJobRow),
      providesTags: ["CurrentUser"]
    }),
    getAdminJobs: builder.query<DashboardJobRow[], void>({
      query: () => "/jobs/admin/list",
      transformResponse: (response: ApiEnvelope<BackendJob[]>) => response.data.map(mapDashboardJobRow),
      providesTags: ["CurrentUser"]
    }),
    updateJobStatus: builder.mutation<DashboardJobRow, { id: string; status: "pending" | "draft" | "published" | "closed" }>({
      query: ({ id, status }) => ({
        url: `/jobs/${id}/status`,
        method: "PATCH",
        body: { status }
      }),
      transformResponse: (response: ApiEnvelope<BackendJob>) => mapDashboardJobRow(response.data),
      invalidatesTags: ["CurrentUser", "Jobs"]
    }),
    deleteJob: builder.mutation<{ id: string; deleted: boolean }, string>({
      query: (id) => ({
        url: `/jobs/${id}`,
        method: "DELETE"
      }),
      transformResponse: (response: ApiEnvelope<{ id: string; deleted: boolean }>) => response.data,
      invalidatesTags: ["CurrentUser", "Jobs"]
    })
  })
});

export const {
  useGetAboutPageQuery,
  useGetAdminJobsQuery,
  useGetAdminCompaniesQuery,
  useCreateCompanyMutation,
  useCreateJobMutation,
  useDeleteCompanyMutation,
  useDeleteJobMutation,
  useGetCategoriesQuery,
  useGetCompaniesQuery,
  useGetContactPageQuery,
  useGetCurrentUserQuery,
  useGetDashboardSummaryQuery,
  useGetEmployerCompaniesQuery,
  useGetEmployerJobsQuery,
  useGetHomePageQuery,
  useGetJobBySlugQuery,
  useGetJobsPageQuery,
  useLoginMutation,
  useLogoutMutation,
  useRegisterMutation,
  useUpdateJobStatusMutation,
  useUpdateCompanyStatusMutation,
  useUpdateProfileMutation,
  useVerifyEmailMutation
} = jobPortalApi;
