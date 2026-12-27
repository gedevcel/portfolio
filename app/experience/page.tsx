import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LetsTalk } from "@/components/layout/lets-talk";
import { PageTitle } from "@/components/layout/page-title";
import { jobs } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Where Gerard Doncel has worked as a software developer: ThinkUPC, eAgora, 3&Punt and Namastech.",
};

export default function Experience() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="pt-16 pb-16 sm:pt-28 sm:pb-24">
          <PageTitle label="where i've worked" title="Experience" />
          <ol className="mt-12 flex flex-col gap-14 sm:mt-16 sm:gap-16">
            {jobs.map((job) => (
              <li
                key={job.company}
                className="flex flex-wrap gap-x-8 gap-y-3"
              >
                <p className="font-mono text-sm leading-7 text-zinc-400 sm:w-48 sm:shrink-0">
                  {job.period.replace(" - ", " — ")}
                </p>
                <div className="min-w-0 max-w-xl flex-1 basis-full sm:basis-80">
                  <h2 className="text-lg font-medium sm:text-xl">
                    {job.company}{" "}
                    <span className="font-normal text-zinc-400">
                      <span className="mx-1.5">·</span> {job.role}
                    </span>
                  </h2>
                  <p className="mt-4 leading-[1.625] text-zinc-400">
                    {job.description}
                  </p>
                  <p className="mt-5 font-mono text-xs leading-5 text-zinc-400">
                    {job.stack.map((tech) => tech.toLowerCase()).join(" · ")}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <LetsTalk />
      </main>
      <Footer />
    </div>
  );
}
