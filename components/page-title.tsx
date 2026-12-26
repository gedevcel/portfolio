export function PageTitle({ label, title }: { label: string; title: string }) {
  return (
    <>
      <p className="font-mono text-sm text-zinc-500">{label}</p>
      <h1 className="mt-4 max-w-md text-3xl font-medium leading-tight tracking-tight">
        {title}
      </h1>
    </>
  );
}
