import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { SectionHeading } from "./section-heading";

export function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-8 border-b border-zinc-800 py-16 sm:py-24">
      <SectionHeading
        number="01"
        title="Selected work"
        link={{ href: "/projects", label: "all projects" }}
      />
      <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2">
        {projects.slice(0, 2).map((project) => (
          <article key={project.title} className="flex flex-col gap-5">
            <Link
              href="/projects"
              aria-label={`${project.title} on the projects page`}
              className="group relative block aspect-16/10 overflow-hidden rounded-lg bg-zinc-900"
            >
              <Image
                src={project.images[0].src}
                alt=""
                fill
                sizes="(min-width: 640px) 450px, 100vw"
                className="object-cover object-top brightness-75 grayscale transition duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-100 group-hover:grayscale-0 group-focus-visible:brightness-100 group-focus-visible:grayscale-0 motion-reduce:transition-none"
              />
            </Link>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-medium">{project.title}</h3>
                <p className="font-mono text-xs text-zinc-400">
                  {project.stack.split(", ").join(" · ")}
                </p>
              </div>
              <p className="mt-2.5 leading-[1.625] text-zinc-400">
                {project.description}
              </p>
              <p className="mt-4 flex gap-5 font-mono text-sm">
                {project.links.map((link, i) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`transition-colors hover:text-white ${
                      i === 0 ? "text-white" : "text-zinc-400"
                    }`}
                  >
                    {link.label} ↗
                  </a>
                ))}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
