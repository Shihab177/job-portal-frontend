import Link from "next/link";
import { BriefcaseBusiness } from "lucide-react";
import { footerGroups } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  return (
    <footer className="bg-black py-14 text-white">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <BriefcaseBusiness className="h-6 w-6" />
              <span className="text-2xl font-semibold">Job</span>
            </div>
            <p className="mt-6 max-w-sm text-lg font-semibold leading-9 text-white/80">
              Quis enim pellentesque viverra tellus eget malesuada facilisis. Congue nibh vivamus aliquet nunc mauris d...
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold">Company</h3>
            <div className="mt-6 space-y-3 text-lg text-white/80">
              {footerGroups.company.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-semibold">Job Categories</h3>
            <div className="mt-6 space-y-3 text-lg text-white/80">
              {footerGroups.categories.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-semibold">Newsletter</h3>
            <p className="mt-4 text-lg leading-8 text-white/70">Eu nunc pretium vitae platea. Non netus elementum vulputate</p>
            <input className="mt-5 w-full rounded-2xl border border-white/20 bg-transparent px-5 py-4 text-base outline-none placeholder:text-white/40" placeholder="Email Address" />
            <Button className="mt-4 w-full justify-center rounded-2xl py-4 text-base">Subscribe now</Button>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-8 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© Copyright Job Portal 2024. Designed by Figma.guru</p>
          <div className="flex gap-6">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
