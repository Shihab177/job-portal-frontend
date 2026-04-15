"use client";

import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { BriefcaseBusiness, Building2, Search, Users } from "lucide-react";
import { JobCard } from "@/components/jobs/job-card";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { useGetHomePageQuery } from "@/store/api/jobPortalApi";

export function HomePageSections() {
  const { data, isLoading, isError } = useGetHomePageQuery(undefined);

  if (isLoading) return <SectionFallback message="Loading homepage content..." />;
  if (isError || !data) return <SectionFallback message="Homepage content could not be loaded." />;

  return (
    <>
      <section className="overflow-hidden bg-hero">
        <div className="container-shell py-16 text-white md:py-24">
          <div className="mx-auto max-w-5xl text-center">
            <h1 className="text-5xl font-extrabold tracking-tight md:text-8xl">Find Your Dream Job Today!</h1>
            <p className="mt-6 text-lg text-white/75 md:text-2xl">Connecting Talent with Opportunity: Your Gateway to Career Success</p>
            <div className="mt-10 rounded-[28px] bg-white p-3 shadow-2xl">
              <div className="grid gap-3 md:grid-cols-[1.2fr_1fr_1fr_auto]">
                {["Job Title or Company", "Select Location", "Select Category"].map((placeholder) => (
                  <div key={placeholder} className="flex items-center gap-3 rounded-2xl border border-slate-100 px-4 py-4 text-slate-500">
                    <Search className="h-5 w-5 md:hidden" />
                    <input className="w-full outline-none" placeholder={placeholder} />
                  </div>
                ))}
                <Button className="rounded-2xl px-8 py-4 text-base md:text-xl">Search Job</Button>
              </div>
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 md:gap-14">
              <Stat icon={<BriefcaseBusiness className="h-7 w-7" />} value="25,850" label="Jobs" />
              <Stat icon={<Users className="h-7 w-7" />} value="10,250" label="Candidates" />
              <Stat icon={<Building2 className="h-7 w-7" />} value="18,400" label="Companies" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black py-8">
        <div className="container-shell grid grid-cols-2 gap-8 text-center text-2xl font-semibold text-white/90 md:grid-cols-5">
          {data.partnerLogos.map((logo) => (
            <p key={logo}>{logo}</p>
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading title="Recent Jobs Available" description="At eu lobortis pretium tincidunt amet lacus ut aenean aliquet..." />
            <a href="/jobs" className="text-xl font-semibold text-brand underline underline-offset-4">View all</a>
          </div>
          <div className="mt-10 space-y-6">
            {data.jobs.slice(0, 5).map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-brand-muted">
        <div className="container-shell">
          <SectionHeading title="Browse by Category" description="At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum id scel..." align="center" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {data.categories.map((category) => (
              <Link
                key={category.title}
                href={`/jobs?category=${encodeURIComponent(category.title)}`}
                className="panel flex min-h-64 flex-col items-center justify-center p-8 text-center transition duration-200 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_60px_rgba(15,23,42,0.1)]"
              >
                <div className="h-16 w-16 rounded-2xl bg-brand/10" />
                <h3 className="mt-6 text-3xl font-bold">{category.title}</h3>
                <span className="pill mt-4">{category.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-[32px] bg-slate-300">
            <Image src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80" alt="Team working" width={1200} height={900} className="h-full min-h-[420px] w-full object-cover" />
          </div>
          <div>
            <SectionHeading title="Good Life Begins With A Good Company" />
            <p className="mt-5 text-lg leading-8 text-brand-soft">Ultricies purus dolor viverra mi laoreet at cursus justo. Ultrices purus diam egestas amet faucibus tempor blandit.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/jobs">Search Job</Button>
              <a href="/about" className="inline-flex items-center px-2 text-lg font-semibold text-brand underline underline-offset-4">Learn more</a>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                ["12k+", "Clients worldwide"],
                ["20k+", "Active resume"],
                ["18k+", "Companies"]
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="text-5xl font-extrabold text-brand">{value}</p>
                  <p className="mt-3 text-3xl font-semibold">{label}</p>
                  <p className="mt-3 text-lg leading-8 text-brand-soft ">At eu lobortis pretium tincidunt amet lacus ut aenean aliquet.</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="container-shell overflow-hidden rounded-[32px] bg-black">
          <div className="grid gap-8 px-8 py-10 text-white lg:grid-cols-[0.9fr_1.1fr] lg:px-14">
            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-extrabold md:text-6xl">Create A Better Future For Yourself</h2>
              <p className="mt-5 max-w-lg text-lg text-white/70">At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum id scelerisque rhoncus...</p>
              <Button href="/jobs" className="mt-8 w-fit">Search Job</Button>
            </div>
            <div className="overflow-hidden rounded-[28px]">
              <Image src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" alt="Diverse professionals" width={1200} height={700} className="h-full min-h-[280px] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-brand-muted">
        <div className="container-shell">
          <SectionHeading title="Testimonials from Our Customers" description="At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum id..." align="center" />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {data.testimonials.map((item) => (
              <div key={item.name} className="panel p-8">
                <div className="text-2xl text-amber-400">★★★★★</div>
                <h3 className="mt-5 text-4xl font-bold">{item.title}</h3>
                <p className="mt-5 text-lg leading-8 text-brand-soft">{item.quote}</p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full bg-slate-300" />
                  <div>
                    <p className="text-xl font-semibold">{item.name}</p>
                    <p className="text-brand-soft">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading title="News and Blog" description="Metus faucibus sed turpis lectus feugiat tincidunt. Rhoncus sed tristique in dolor" />
            <a href="/about" className="text-xl font-semibold text-brand underline underline-offset-4">View all</a>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {data.blogs.map((blog) => (
              <article key={blog.title}>
                <div className="relative overflow-hidden rounded-[28px]">
                  <Image src={blog.image} alt={blog.title} width={1200} height={700} className="h-[340px] w-full object-cover" />
                  <span className="absolute left-5 top-5 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white">{blog.type}</span>
                </div>
                <p className="mt-5 text-xl text-brand-soft">{blog.date}</p>
                <h3 className="mt-2 text-3xl font-bold leading-tight">{blog.title}</h3>
                <a href="#" className="mt-5 inline-block text-xl font-semibold text-brand">Read more -&gt;</a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ icon, value, label }: { icon: ReactNode; value: string; label: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand">{icon}</div>
      <div className="text-left">
        <p className="text-3xl font-extrabold">{value}</p>
        <p className="text-xl text-white/70">{label}</p>
      </div>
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
