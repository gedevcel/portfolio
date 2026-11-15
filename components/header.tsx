"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "/" },
  { href: "/experience", label: "/experience" },
  { href: "/projects", label: "/projects" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="grid grid-cols-[1fr_auto] items-center gap-x-6 py-5 font-mono text-sm">
      <Link
        href="/"
        className="text-white"
        onClick={() => setOpen(false)}
      >
        gerard doncel
      </Link>
      <button
        type="button"
        className="text-zinc-500 transition-colors hover:text-white sm:hidden"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        [{open ? "close" : "menu"}]
      </button>
      <nav
        id="site-nav"
        className={
          open
            ? "col-span-2 mt-4 flex flex-col items-end gap-3 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:mt-0 sm:flex-row sm:gap-4"
            : "hidden sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:flex sm:gap-4"
        }
      >
        {links.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href || pathname.startsWith(`${link.href}/`);

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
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
