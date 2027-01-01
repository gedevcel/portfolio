import { ProjectGallery } from "@/components/projects/project-gallery";
import { projects } from "@/data/projects";
import { SectionHeading } from "./section-heading";

export function SelectedWork() {
  return (
    <section className="py-16 sm:py-24">
      <SectionHeading
        id="work"
        number="01"
        title="Selected work"
        link={{ href: "/projects", label: "all projects" }}
      />
      <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2">
        {projects.slice(0, 2).map((project) => (
          <article key={project.title} className="flex flex-col gap-5">
            <ProjectGallery
              title={project.title}
              images={project.images}
              showCount={false}
            />
            <div className="flex flex-1 flex-col">
              <h3 className="text-xl font-medium">{project.title}</h3>
              <p className="mt-2 font-mono text-xs text-zinc-400">
                {project.stack.split(", ").join(" · ")}
              </p>
              <p className="mt-4 leading-[1.625] text-zinc-400">
                {project.description}
              </p>
              <p className="mt-auto flex gap-5 pt-5 font-mono text-sm">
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
  );
}
