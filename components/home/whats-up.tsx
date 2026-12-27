import type { ReactNode } from "react";

const letterboxd = "https://letterboxd.com/Umigame/";
const goodreads = "https://www.goodreads.com/user/show/112720886-gerard";

function HobbyLink({
  href,
  title,
  children,
}: {
  href: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      title={title}
      target="_blank"
      rel="noreferrer"
      className="whitespace-nowrap underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
    >
      {children}
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="ml-0.5 inline-block size-3.5 align-[-0.125em]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 7h10v10" />
        <path d="M7 17 17 7" />
      </svg>
    </a>
  );
}

const items: { label: string; value: ReactNode }[] = [
  { label: "working on", value: "software developer at ThinkUPC" },
  {
    label: "hobbies",
    value: (
      <>
        videogames, gym,{" "}
        <HobbyLink href={letterboxd} title="my letterboxd">
          movies
        </HobbyLink>{" "}
        and{" "}
        <HobbyLink href={goodreads} title="my goodreads">
          books
        </HobbyLink>
      </>
    ),
  },
  { label: "stack", value: "php, laravel, react, typescript" },
];

export function WhatsUp() {
  return (
    <section className="grid gap-x-8 gap-y-3 sm:grid-cols-[12rem_1fr]">
      <h2 className="font-mono text-sm text-zinc-500">about me</h2>
      <ul className="flex min-w-0 max-w-lg flex-col gap-3 font-mono text-sm">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:flex-nowrap"
          >
            <span className="shrink-0 text-zinc-300">{item.label}</span>
            <span
              aria-hidden
              className="hidden min-w-5 flex-1 overflow-hidden tracking-[0.3em] text-zinc-700 sm:block"
            >
              ................................................................
            </span>
            <span className="basis-full text-zinc-500 sm:basis-auto sm:text-right">
              {item.value}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
