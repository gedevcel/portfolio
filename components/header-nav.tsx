"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "/" },
  { href: "/blog", label: "/blog" },
  { href: "/about", label: "/about" },
] as const;

export function HeaderNav() {
  const pathname = usePathname();

  return (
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
  );
}
