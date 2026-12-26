import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PageTitle } from "@/components/page-title";
import { ProjectGallery } from "@/components/project-gallery";

export const metadata: Metadata = {
  title: "Projects",
};

const projects = [
  {
    title: "Kindle Cover Formatter",
    description:
      "A tool to resize, edit and format book cover images to fit perfectly on your e-reader.",
    stack: "react, typescript, tailwind, vite",
    links: [
      {
        label: "open app",
        href: "https://kindle-cover-formatter.gerarddoncel.dev/",
      },
      {
        label: "source",
        href: "https://github.com/gedevcel/kindle-cover-formatter",
      },
    ],
    images: [
      {
        src: "/projects/kindle-cover.webp",
        portrait: "/projects/kindle-cover-portrait.webp",
        caption: "cover ready to resize",
      },
      {
        src: "/projects/kindle-guide.webp",
        portrait: "/projects/kindle-guide-portrait.webp",
        caption: "quick guide",
      },
    ],
  },
  {
    title: "UNIX System Scripts",
    description:
      "A collection of Bash scripts for system administration and user management on Unix-like systems.",
    stack: "bash, linux",
    links: [
      {
        label: "source",
        href: "https://github.com/gedevcel/unix-system-scripts",
      },
    ],
    images: [
      {
        src: "/projects/unix-user-stats.webp",
        portrait: "/projects/unix-user-stats-portrait.webp",
        caption: "user_stats.sh, logins and cpu per user",
      },
      {
        src: "/projects/unix-ocupation.webp",
        portrait: "/projects/unix-ocupation-portrait.webp",
        caption: "ocupation.sh, disk usage limits",
      },
      {
        src: "/projects/unix-class-act.webp",
        portrait: "/projects/unix-class-act-portrait.webp",
        caption: "class_act.sh, recent file activity",
      },
    ],
  },
  {
    title: "PokéDex App",
    description:
      "A Pokédex to browse, search and filter Pokémon and check their stats, powered by the PokéAPI.",
    stack: "react, javascript, css, vite",
    links: [
      { label: "open app", href: "https://pokeindex-app.netlify.app/" },
      { label: "source", href: "https://github.com/gedevcel/pokedex-api" },
    ],
    images: [
      {
        src: "/projects/pokedex-all.webp",
        portrait: "/projects/pokedex-all-portrait.webp",
        caption: "pokémon list, dark mode",
      },
      {
        src: "/projects/pokedex-gengar.webp",
        portrait: "/projects/pokedex-gengar-portrait.webp",
        caption: "gengar's stats",
      },
    ],
  },
] as const;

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
