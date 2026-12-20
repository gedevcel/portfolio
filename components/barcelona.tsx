import { BarcelonaDraw } from "@/components/barcelona-draw";

export function Barcelona() {
  return (
    <section className="mt-10 max-w-60">
      <p className="font-mono text-sm text-zinc-500">barcelona / es</p>
      <BarcelonaDraw className="mt-3" />
    </section>
  );
}
