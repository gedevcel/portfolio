import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageTitle } from "@/components/layout/page-title";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Things Gerard Doncel has made: Kindle Cover Formatter, UNIX System Scripts and PokéDex App.",
};

export default function Projects() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pt-16 pb-16">
        <PageTitle label="things i've made" title="projects" />
        <div className="mt-10 flex flex-col gap-16">
          {projects.map((project) => (
            <article
              key={project.title}
              className="grid gap-x-10 gap-y-6 md:grid-cols-2"
            >
              <ProjectGallery title={project.title} images={project.images} />
              <div>
                <h2 className="text-lg font-medium">{project.title}</h2>
                <p className="mt-2 leading-7 text-zinc-300">
                  {project.description}
                </p>
                <p className="mt-4 font-mono text-sm text-zinc-500">
                  {project.stack}
                </p>
                <p className="mt-6 flex gap-4 font-mono text-sm">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white underline decoration-zinc-600 underline-offset-4 transition-colors hover:decoration-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </p>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
