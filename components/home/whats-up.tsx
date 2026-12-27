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
  { label: "working on", value: "Software developer at ThinkUPC" },
  { label: "stack", value: "PHP, Laravel, React, TypeScript" },
  {
    label: "hobbies",
    value: (
      <>
        Videogames, gym,{" "}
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
];

export function WhatsUp() {
  return (
    <section className="flex flex-wrap gap-x-12 gap-y-10 py-16 sm:py-24">
      <h2 className="flex-[1_1_16rem] text-2xl font-medium tracking-tight sm:text-3xl">
        <span className="mr-4 align-middle font-mono text-sm tracking-normal text-zinc-400">
          03
        </span>
        About me
      </h2>
      <dl className="grid flex-[2_1_28rem] gap-8 sm:grid-cols-3">
        {items.map((item) => (
          <div key={item.label}>
            <dt className="font-mono text-[13px] text-zinc-400">{item.label}</dt>
            <dd className="mt-2.5 text-lg leading-7">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
