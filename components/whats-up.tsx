const items = [
  { label: "working on", value: "software developer at ThinkUPC" },
  { label: "hobbies", value: "videogames, gym and movies" },
  { label: "stack", value: "php, laravel, react, typescript" },
] as const;

export function WhatsUp() {
  return (
    <section className="mt-10 max-w-lg">
      <h2 className="font-mono text-sm text-zinc-500">about me</h2>
      <ul className="mt-6 flex flex-col gap-3 font-mono text-sm">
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
1