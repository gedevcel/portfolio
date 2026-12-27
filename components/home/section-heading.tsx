import Link from "next/link";

export function SectionHeading({
  number,
  title,
  link,
}: {
  number: string;
  title: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-3">
      <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
        <span className="mr-4 align-middle font-mono text-sm tracking-normal text-zinc-400">
          {number}
        </span>
        {title}
      </h2>
      {link && (
        <Link
          href={link.href}
          className="font-mono text-sm text-zinc-400 transition-colors hover:text-white"
        >
          {link.label} →
        </Link>
      )}
    </div>
  );
}
