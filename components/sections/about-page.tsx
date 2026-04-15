"use client";

import Image from "next/image";
import { CheckCircle2, CirclePlay, Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { useGetAboutPageQuery } from "@/store/api/jobPortalApi";

export function AboutPageSections() {
  const { data, isLoading, isError } = useGetAboutPageQuery(undefined);

  if (isLoading) return <SectionFallback message="Loading about page..." />;
  if (isError || !data) return <SectionFallback message="About page content could not be loaded." />;

  return (
    <>
      <section className="section-space">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <h2 className="text-3xl font-bold leading-tight md:text-5xl">Et nunc ut tempus duis nisl sed massa</h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-brand-soft">Nisi eget tincidunt turpis faucibus sed. Et aenean aliquam pretium fusce donec dui. Viverra donec aliquet euismod nibh.</p>
          </div>
          <div className="mt-8 overflow-hidden rounded-[28px]">
            <Image src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80" alt="About hero" width={1400} height={700} className="h-[260px] w-full object-cover md:h-[420px]" />
          </div>
        </div>
      </section>

      <section className="pb-14">
        <div className="container-shell">
          <SectionHeading title="How it works" description="Metus faucibus sed turpis lectus feugiat tincidunt." align="center" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {data.aboutFeatures.map((item, index) => (
              <div key={item} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-xl font-bold">{`0${index + 1}`}</h3>
                <p className="mt-2 text-base leading-7 text-brand-soft">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-14">
        <div className="container-shell overflow-hidden rounded-[32px] bg-black text-white">
          <div className="relative">
            <Image src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80" alt="Good life" width={1400} height={720} className="h-[260px] w-full object-cover opacity-75 md:h-[420px]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <CirclePlay className="h-16 w-16 text-brand" />
              <h2 className="mt-6 max-w-xl text-3xl font-extrabold md:text-5xl">Good Life Begins With A Good Company</h2>
            </div>
          </div>
          <div className="grid gap-4 bg-[#111] px-6 py-5 text-sm text-white/70 md:grid-cols-4">
            {["Engaging career advice", "Remote friendly roles", "Employer-ready talent pools", "Transparent hiring updates"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3">
                <CheckCircle2 className="h-5 w-5 text-brand" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-14">
        <div className="container-shell">
          <SectionHeading title="Frequently Asked Questions" align="center" />
          <div className="mx-auto mt-10 max-w-5xl space-y-4">
            {data.faqs.map((faq, index) => (
              <div key={faq.question} className={`rounded-[24px] border p-5 ${index === 0 ? "border-brand bg-brand-muted" : "border-brand-line bg-white"}`}>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-lg font-semibold md:text-xl">{`${index + 1}`.padStart(2, "0")} {faq.question}</p>
                  <Plus className="h-5 w-5 text-brand" />
                </div>
                {index === 0 ? <p className="mt-3 text-brand-soft">{faq.answer}</p> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-14">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid grid-cols-2 gap-4">
            <div className="min-h-72 rounded-[24px] bg-slate-200" />
            <div className="grid gap-4">
              <div className="min-h-32 rounded-[24px] bg-slate-300" />
              <div className="min-h-36 rounded-[24px] bg-slate-100" />
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl font-extrabold md:text-6xl">We're Only Working With The Best</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {["Quality talent network", "Fast hiring pipelines", "More candidate visibility", "Better match rates"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-brand-muted px-4 py-3">
                  <CheckCircle2 className="h-5 w-5 text-brand" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading title="News and Blog" description="Metus faucibus sed turpis lectus feugiat tincidunt. Rhoncus sed tristique in dolor" />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {data.blogs.map((blog) => (
              <article key={blog.title}>
                <div className="relative overflow-hidden rounded-[28px]">
                  <Image src={blog.image} alt={blog.title} width={1200} height={700} className="h-[320px] w-full object-cover" />
                  <span className="absolute left-5 top-5 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white">{blog.type}</span>
                </div>
                <p className="mt-4 text-brand-soft">{blog.date}</p>
                <h3 className="mt-2 text-3xl font-bold leading-tight">{blog.title}</h3>
              </article>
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
