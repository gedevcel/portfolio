import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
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
      <main className="flex-1 pt-16 pb-16">
        <PageTitle label="where i've worked" title="experience" />
        <ol className="mt-10 flex flex-col gap-12">
          {jobs.map((job) => (
            <li
              key={job.company}
              className="grid gap-x-8 gap-y-3 sm:grid-cols-[12rem_1fr]"
            >
              <p className="font-mono text-sm leading-7 text-zinc-500">
                {job.period}
              </p>
              <div className="max-w-lg">
                <h2 className="text-lg font-medium">{job.company}</h2>
                <p className="mt-1 font-mono text-sm text-zinc-500">
                  {job.role}
                </p>
                <p className="mt-4 leading-7 text-zinc-300">
                  {job.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm text-zinc-500">
                  {job.stack.map((tech) => (
                    <li key={tech}>{tech.toLowerCase()}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </main>
      <Footer />
    </div>
  );
}
