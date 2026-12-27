export function PageTitle({ label, title }: { label: string; title: string }) {
  return (
    <>
      <p className="font-mono text-sm text-zinc-400">{label}</p>
      <h1 className="mt-5 text-5xl leading-none font-medium tracking-[-0.04em] sm:mt-6 sm:text-6xl">
        {title}
      </h1>
    </>
  );
}
