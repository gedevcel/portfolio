export const email = "gerard.doncel.gutierrez@gmail.com";

export function LetsTalk() {
  return (
    <section className="border-t border-zinc-800 pt-16 pb-12 sm:pt-24 sm:pb-16">
      <p className="font-mono text-sm text-zinc-400">got an idea?</p>
      <a
        href={`mailto:${email}`}
        className="mt-3 inline-block text-4xl font-medium tracking-[-0.035em] text-white transition-colors hover:text-zinc-300 sm:mt-4 sm:text-[3.5rem] sm:leading-[1.05]"
      >
        Let&apos;s talk
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="ml-[0.15em] inline-block size-[0.8em] align-[-0.08em]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M13 5h6v6" />
          <path d="M19 5 5 19" />
        </svg>
      </a>
    </section>
  );
}
