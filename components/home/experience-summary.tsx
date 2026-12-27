import { jobs } from "@/data/experience";
import { SectionHeading } from "./section-heading";

export function ExperienceSummary() {
  return (
    <section className="py-16 sm:py-24">
      <SectionHeading
        number="02"
        title="Experience"
        link={{ href: "/experience", label: "full history" }}
      />
      <ol className="mt-10 border-b border-zinc-800">
        {jobs.map((job) => (
          <li
            key={job.company}
            className="flex flex-wrap items-baseline gap-x-8 gap-y-2 border-t border-zinc-800 py-6"
          >
            <span className="font-mono text-sm text-zinc-400 sm:w-48 sm:shrink-0">
              {job.period.replace(" - ", " — ")}
            </span>
            <span className="min-w-0 flex-1 basis-full text-lg font-medium sm:basis-64 sm:text-xl">
              {job.company}{" "}
              <span className="font-normal text-zinc-400">
                <span className="mx-1.5">·</span> {job.role}
              </span>
            </span>
            <span className="hidden font-mono text-[13px] text-zinc-400 md:block">
              {job.stack
                .slice(0, 3)
                .map((tech) => tech.toLowerCase())
                .join(" · ")}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
