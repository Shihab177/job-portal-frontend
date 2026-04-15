"use client";

import Link from "next/link";
import { BriefcaseBusiness, ChevronDown, LogOut, Menu, PencilLine, UserCircle2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { navigation } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { setMobileMenuOpen } from "@/store/features/uiSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearAuthenticatedUser, setProfileModalOpen } from "@/store/features/authSlice";
import { useLogoutMutation } from "@/store/api/jobPortalApi";

export function SiteHeader() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);
  const user = useAppSelector((state) => state.auth.user);
  const [logoutUser] = useLogoutMutation();

  const initials = user?.fullName
    ?.split(" ")
    .map((item) => item[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  async function handleLogout() {
    try {
      await logoutUser().unwrap();
    } finally {
      dispatch(clearAuthenticatedUser());
      router.push("/login");
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-dark/95 backdrop-blur">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 text-white">
          <BriefcaseBusiness className="h-6 w-6" />
          <span className="text-xl font-bold">Job Portal</span>
        </Link>
        <nav className="hidden items-center gap-10 text-sm text-white/70 md:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
          {user ? (
            <Link href="/dashboard" className="font-semibold text-white">
              Dashboard
            </Link>
          ) : null}
        </nav>
        {user ? (
          <div className="relative hidden md:block">
            <div className="group relative">
              <button className="flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {initials || <UserCircle2 className="h-5 w-5" />}
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold">{user.fullName}</p>
                  <p className="text-xs text-white/60">{user.role}</p>
                </div>
                <ChevronDown className="h-4 w-4 text-white/70" />
              </button>

              <div className="invisible absolute right-0 top-full  w-56 rounded-2xl border border-white/10 bg-brand-dark p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => dispatch(setProfileModalOpen(true))}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/85 transition hover:bg-white/10"
                >
                  <PencilLine className="h-4 w-4" />
                  Edit profile
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/85 transition hover:bg-white/10"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="hidden items-center gap-4 md:flex">
            <Link href="/login" className="text-sm font-medium text-white">
              Login
            </Link>
            <Button href="/register" className="px-6 py-2.5">
              Register
            </Button>
          </div>
        )}
        <button
          aria-label="Toggle menu"
          className="rounded-xl border border-white/20 p-2 text-white md:hidden"
          onClick={() => dispatch(setMobileMenuOpen(!mobileMenuOpen))}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-white/10 bg-brand-dark md:hidden">
          <div className="container-shell flex flex-col gap-4 py-5 text-white/80">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="py-1 text-sm" onClick={() => dispatch(setMobileMenuOpen(false))}>
                {item.label}
              </Link>
            ))}
            {user ? (
              <Link href="/dashboard" className="py-1 text-sm text-white" onClick={() => dispatch(setMobileMenuOpen(false))}>
                Dashboard
              </Link>
            ) : null}
            {user ? (
              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  className="block py-1 text-left text-sm text-white"
                  onClick={() => {
                    dispatch(setProfileModalOpen(true));
                    dispatch(setMobileMenuOpen(false));
                  }}
                >
                  Edit profile
                </button>
                <button
                  type="button"
                  className="block py-1 text-left text-sm text-white"
                  onClick={() => {
                    dispatch(setMobileMenuOpen(false));
                    void handleLogout();
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 pt-2">
                <Link href="/login" className="text-sm font-medium text-white" onClick={() => dispatch(setMobileMenuOpen(false))}>
                  Login
                </Link>
                <Button href="/register" className="px-5 py-2.5">
                  Register
                </Button>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
