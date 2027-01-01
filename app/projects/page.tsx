import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LetsTalk } from "@/components/layout/lets-talk";
import { PageTitle } from "@/components/layout/page-title";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Things Gerard Doncel has made: eBook Cover Formatter, Bare, PokéDex and UNIX System Scripts.",
};

export default function Projects() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="pt-16 pb-16 sm:pt-28 sm:pb-24">
          <PageTitle label="things i've made" title="Projects" />
          <div className="mt-12 flex flex-col gap-16 sm:mt-16 sm:gap-20">
            {projects.map((project) => (
              <article
                key={project.title}
                className="grid gap-x-10 gap-y-6 md:grid-cols-2"
              >
                <ProjectGallery title={project.title} images={project.images} />
                <div>
                  <h2 className="text-xl font-medium">{project.title}</h2>
                  <p className="mt-2 font-mono text-xs text-zinc-400">
                    {project.stack.split(", ").join(" · ")}
                  </p>
                  <p className="mt-4 leading-[1.625] text-zinc-400">
                    {project.description}
                  </p>
                  <p className="mt-5 flex gap-5 font-mono text-sm">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-400 transition-colors hover:text-white"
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
        <LetsTalk />
      </main>
      <Footer />
    </div>
  );
}
