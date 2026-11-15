import Link from "next/link";
import { HeaderNav } from "@/components/header-nav";

export function Header() {
  return (
    <header className="flex items-center justify-between py-5 font-mono text-sm">
      <Link href="/" className="text-white">
        Gerard Doncel
      </Link>
      <HeaderNav />
    </header>
  );
}
