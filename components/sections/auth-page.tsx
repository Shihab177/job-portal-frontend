"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { UserRole } from "@/lib/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useLoginMutation, useRegisterMutation, useVerifyEmailMutation } from "@/store/api/jobPortalApi";
import { setAuthenticatedUser } from "@/store/features/authSlice";
import { addToast } from "@/store/features/uiSlice";

type AuthPageProps = {
  mode: "login" | "register";
};

const content = {
  login: {
    title: "Welcome Back",
    description: "Login kore saved jobs, applications, আর candidate activity easily manage koro.",
    submitLabel: "Login Now",
    alternateLabel: "New here?",
    alternateHref: "/register",
    alternateCta: "Create account",
    points: ["Track applied jobs", "Save roles for later", "Manage your candidate profile"]
  },
  register: {
    title: "Create Your Account",
    description: "Candidate ba employer hisebe account create kore job portal experience start koro.",
    submitLabel: "Create Account",
    alternateLabel: "Already have an account?",
    alternateHref: "/login",
    alternateCta: "Login now",
    points: ["Apply in one place", "Build your profile", "Get matched faster"]
  }
} as const;

export function AuthPageSection({ mode }: AuthPageProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [registerUser, { isLoading: isRegistering }] = useRegisterMutation();
  const [verifyEmail, { isLoading: isVerifying }] = useVerifyEmailMutation();
  const [loginUser, { isLoading: isLoggingIn }] = useLoginMutation();
  const [verificationEmail, setVerificationEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [registerForm, setRegisterForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "candidate" as UserRole
  });
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: ""
  });
  const page = content[mode];

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [router, user]);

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

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (registerForm.password !== registerForm.confirmPassword) {
      notify("Password and confirm password match korte hobe.", "error");
      return;
    }

    try {
      const response = await registerUser({
        fullName: registerForm.fullName,
        email: registerForm.email,
        phone: registerForm.phone,
        password: registerForm.password,
        role: registerForm.role
      }).unwrap();

      setVerificationEmail(response.email);
      notify("Verification code email-e pathano hoyeche.", "success");
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  }

  async function handleVerification(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await verifyEmail({ email: verificationEmail, code: verificationCode }).unwrap();
      notify("Register successful. Ekhon login koro.", "success");
      router.push("/login");
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  }

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const response = await loginUser(loginForm).unwrap();
      dispatch(setAuthenticatedUser({ user: response.user, accessToken: response.accessToken }));
      notify("Login successful.", "success");
      router.push("/dashboard");
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  }

  return (
    <section className="section-space bg-[linear-gradient(180deg,#07110f_0%,#0b1513_22%,#ffffff_22%,#ffffff_100%)]">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[32px] bg-brand-dark p-8 text-white md:p-12">
            <span className="pill bg-white/10 text-white">Job Portal Access</span>
            <h1 className="mt-6 text-4xl font-extrabold md:text-6xl">{page.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/70">{page.description}</p>
            <div className="mt-10 space-y-4">
              {page.points.map((point) => (
                <div key={point} className="flex items-center gap-3 text-base text-white/85 md:text-lg">
                  <CheckCircle2 className="h-5 w-5 text-brand" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
            <div className="mt-12 rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.24em] text-white/50">Portal Tips</p>
              <p className="mt-3 text-xl font-semibold">Use your account to save jobs, submit applications, and manage profile details from one place.</p>
            </div>
          </div>

          <div className="panel p-6 sm:p-8 md:p-10">
            <div className="max-w-xl">
              <h2 className="text-3xl font-extrabold text-brand-ink md:text-5xl">
                {mode === "login" ? "Sign in to continue" : "Get started in a few steps"}
              </h2>
              <p className="mt-4 text-base leading-7 text-brand-soft md:text-lg">{page.description}</p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={mode === "login" ? handleLogin : handleRegister}>
              {mode === "register" ? (
                <div className="grid gap-5 md:grid-cols-2">
                  <input
                    className="rounded-2xl border border-brand-line px-4 py-3 outline-none"
                    placeholder="Full name"
                    value={registerForm.fullName}
                    onChange={(event) => setRegisterForm((current) => ({ ...current, fullName: event.target.value }))}
                    required
                  />
                  <select
                    className="rounded-2xl border border-brand-line px-4 py-3 outline-none"
                    value={registerForm.role}
                    onChange={(event) => setRegisterForm((current) => ({ ...current, role: event.target.value as UserRole }))}
                  >
                    <option value="candidate">Candidate</option>
                    <option value="employer">Employer</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              ) : null}

              <input
                className="w-full rounded-2xl border border-brand-line px-4 py-3 outline-none"
                placeholder="Email address"
                type="email"
                value={mode === "login" ? loginForm.email : registerForm.email}
                onChange={(event) =>
                  mode === "login"
                    ? setLoginForm((current) => ({ ...current, email: event.target.value }))
                    : setRegisterForm((current) => ({ ...current, email: event.target.value }))
                }
                required
              />
              {mode === "register" ? (
                <input
                  className="w-full rounded-2xl border border-brand-line px-4 py-3 outline-none"
                  placeholder="Phone number"
                  type="tel"
                  value={registerForm.phone}
                  onChange={(event) => setRegisterForm((current) => ({ ...current, phone: event.target.value }))}
                />
              ) : null}
              <input
                className="w-full rounded-2xl border border-brand-line px-4 py-3 outline-none"
                placeholder="Password"
                type="password"
                value={mode === "login" ? loginForm.password : registerForm.password}
                onChange={(event) =>
                  mode === "login"
                    ? setLoginForm((current) => ({ ...current, password: event.target.value }))
                    : setRegisterForm((current) => ({ ...current, password: event.target.value }))
                }
                required
              />
              {mode === "register" ? (
                <input
                  className="w-full rounded-2xl border border-brand-line px-4 py-3 outline-none"
                  placeholder="Confirm password"
                  type="password"
                  value={registerForm.confirmPassword}
                  onChange={(event) => setRegisterForm((current) => ({ ...current, confirmPassword: event.target.value }))}
                  required
                />
              ) : null}

              {mode === "login" ? (
                <div className="flex items-center justify-between gap-4 text-sm text-brand-soft">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Remember me
                  </label>
                  <Link href="/contact" className="font-semibold text-brand">
                    Forgot password?
                  </Link>
                </div>
              ) : (
                <label className="flex items-start gap-3 text-sm leading-6 text-brand-soft">
                  <input type="checkbox" className="mt-1" />
                  I agree to the platform terms, privacy policy, and candidate communication preferences.
                </label>
              )}

              <button type="submit" className="w-full rounded-2xl bg-brand py-4 text-base font-semibold text-white disabled:opacity-60" disabled={isRegistering || isLoggingIn}>
                {isRegistering || isLoggingIn ? "Please wait..." : page.submitLabel}
              </button>
            </form>

            {mode === "register" && verificationEmail ? (
              <form className="mt-6 rounded-[24px] border border-brand/15 bg-brand/5 p-5" onSubmit={handleVerification}>
                <p className="text-sm font-semibold text-brand-ink">Email verification</p>
                <p className="mt-2 text-sm leading-6 text-brand-soft">
                  <span className="font-semibold text-brand-ink">{verificationEmail}</span> এ 6 digit code পাঠানো হয়েছে।
                </p>
                <input
                  className="mt-4 w-full rounded-2xl border border-brand-line px-4 py-3 outline-none"
                  placeholder="Enter verification code"
                  value={verificationCode}
                  onChange={(event) => setVerificationCode(event.target.value)}
                  required
                />
                <button type="submit" disabled={isVerifying} className="mt-4 w-full rounded-2xl bg-brand-dark py-3 text-sm font-semibold text-white disabled:opacity-60">
                  {isVerifying ? "Verifying..." : "Verify email"}
                </button>
              </form>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-brand-soft">
              <span>{page.alternateLabel}</span>
              <Link href={page.alternateHref} className="inline-flex items-center gap-2 font-semibold text-brand">
                {page.alternateCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
