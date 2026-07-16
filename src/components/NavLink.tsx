"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  label: string;
};

export default function NavLink({ href, label }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={[
        "relative font-medium no-underline transition-colors px-1 py-0.5",
        isActive
          ? "text-[var(--color-primary)] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[var(--color-accent)]"
          : "text-[var(--color-text)] hover:text-[var(--color-primary)] hover:underline",
      ].join(" ")}
    >
      {label}
    </Link>
  );
}
