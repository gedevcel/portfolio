import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PageTitle } from "@/components/page-title";

export const metadata: Metadata = {
  title: "Experience",
};

const jobs = [
  {
    company: "ThinkUPC",
    role: "software developer",
    period: "apr 2026 - present",
    description:
      "Developing custom software for a range of clients. Working with them to analyze requirements, craft solutions that fit their needs and ensure smooth integration, including some Moodle work.",
    stack: ["PHP", "JavaScript", "CSS", "PostgreSQL", "MySQL", "Git"],
  },
  {
    company: "eAgora",
    role: "full-stack developer",
    period: "oct 2024 - oct 2025",
    description:
      "Working with a development team to enhance the main platform, including integrating and refining APIs and endpoints, while also managing a dashboard that allows for a variety of actions.",
    stack: [
      "Laravel",
      "Livewire",
      "AlpineJS",
      "JavaScript",
      "Tailwind",
      "MySQL",
      "Git",
    ],
  },
  {
    company: "3&Punt",
    role: "backend developer",
    period: "jan 2023 - oct 2024",
    description:
      "Developing quality Moodle plugins and integrations. Utilizing technologies to enhance the Moodle e-learning experience. Collaborating with clients, I analyze requirements to craft optimal solutions and ensure smooth integration.",
    stack: ["PHP", "JavaScript", "Bootstrap", "MySQL", "Git", "Moodle"],
  },
  {
    company: "Namastech",
    role: "full-stack developer",
    period: "apr 2022 - sep 2022",
    description:
      "Fixing general bugs of their web application (4DMOVIN). Development of small tools to improve web utility. Building WordPress sites, including landing pages, working with WooCommerce.",
    stack: ["PHP", "Angular", "TypeScript", "WordPress", "CSS", "MySQL", "Git"],
  },
] as const;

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
