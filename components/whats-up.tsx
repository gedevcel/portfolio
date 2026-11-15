const items = [
  { label: "Working on", value: "Software Developer at ThinkUPC" },
  { label: "Backend", value: "PHP and Laravel" },
  { label: "Frontend", value: "React and TypeScript" },
] as const;

export function WhatsUp() {
  return (
    <section className="mt-16 max-w-lg">
      <h2 className="font-mono text-sm text-zinc-500">What's up?</h2>
      <ul className="mt-6 flex flex-col gap-3 font-mono text-sm">
        {items.map((item) => (
          <li key={item.label} className="flex items-baseline gap-3">
            <span className="shrink-0 text-zinc-300">{item.label}</span>
            <span
              aria-hidden
              className="min-w-4 flex-1 overflow-hidden text-zinc-700 tracking-[0.3em]"
            >
              ................................................................
            </span>
            <span className="shrink text-right text-zinc-500">{item.value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
