"use client";

import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGetContactPageQuery } from "@/store/api/jobPortalApi";

const icons = [Phone, Mail, Clock3, MapPin];

export function ContactPageSections() {
  const { data, isLoading, isError } = useGetContactPageQuery(undefined);

  if (isLoading) return <SectionFallback message="Loading contact page..." />;
  if (isError || !data) return <SectionFallback message="Contact page content could not be loaded." />;

  return (
    <>
      <section className="section-space">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h2 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl">You Will Grow, You Will Succeed. We Promise That</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-brand-soft">Pellentesque ac faucibus nunc mi proin. Dignissim mattis in lectus tincidunt tincidunt ultrices.</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {data.contactCards.map((card, index) => {
                const Icon = icons[index] ?? Phone;
                return (
                  <div key={card.title}>
                    <Icon className="h-7 w-7 text-brand" />
                    <h3 className="mt-3 text-2xl font-bold">{card.title}</h3>
                    <p className="mt-2 text-lg leading-8 text-brand-soft">{card.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="rounded-[28px] bg-brand-muted p-6 md:p-8">
            <h3 className="text-center text-3xl font-bold">Contact Info</h3>
            <p className="mt-3 text-center text-brand-soft">Mi nibh dis faucibus proin lacus tristique</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <input className="rounded-2xl border border-white bg-white px-4 py-3 outline-none" placeholder="Your name" />
              <input className="rounded-2xl border border-white bg-white px-4 py-3 outline-none" placeholder="Your last name" />
            </div>
            <input className="mt-4 w-full rounded-2xl border border-white bg-white px-4 py-3 outline-none" placeholder="Your E-mail address" />
            <textarea className="mt-4 min-h-48 w-full rounded-2xl border border-white bg-white px-4 py-3 outline-none" placeholder="Your message..." />
            <Button className="mt-5 w-full sm:w-auto">Send Message</Button>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="container-shell">
          <div className="h-[260px] overflow-hidden rounded-[32px] border border-brand/10 bg-[radial-gradient(circle_at_60%_50%,rgba(51,161,151,0.45),transparent_8%),linear-gradient(135deg,#f1f6fb,#f6f6f6)] md:h-[420px]" />
        </div>
      </section>

      <section className="pb-14">
        <div className="container-shell grid grid-cols-2 gap-8 text-center text-2xl font-semibold text-slate-300 md:grid-cols-4">
          {data.partnerLogos.slice(0, 4).map((logo) => (
            <p key={logo}>{logo}</p>
          ))}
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
