"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "/" },
  { href: "/experience", label: "/experience" },
  { href: "/projects", label: "/projects" },
  { href: "/blog", label: "/blog" },
] as const;

export function Header() {
  const pathname = usePathname();

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5 font-mono text-sm">
      <Link href="/" className="flex items-center gap-3 text-white">
        gerard doncel
      </Link>
      <nav className="flex gap-4">
        {links.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href || pathname.startsWith(`${link.href}/`);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={
                active
                  ? "text-white"
                  : "text-zinc-500 transition-colors hover:text-white"
              }
            >
              [{link.label}]
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
