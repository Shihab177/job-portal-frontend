import Link from "next/link";
import { clsx } from "clsx";
import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
};

const classes =
  "inline-flex items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand/90";

export function Button({ children, href, className }: ButtonProps) {
  if (href) {
    return (
      <Link href={href} className={clsx(classes, className)}>
        {children}
      </Link>
    );
  }

  return <button className={clsx(classes, className)}>{children}</button>;
}
