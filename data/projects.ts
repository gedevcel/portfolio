// The first two also show up as "Selected work" on the home page.
export const projects = [
  {
    title: "eBook Cover Formatter",
    description:
      "A tool to resize, edit and format book cover images to fit perfectly on your e-reader.",
    stack: "react, typescript, tailwind",
    links: [
      {
        label: "open app",
        href: "https://ecover.gedevcel.dev/",
      },
      {
        label: "source",
        href: "https://github.com/gedevcel/kindle-cover-formatter",
      },
    ],
    images: [
      {
        src: "/images/projects/kindle-cover-formatter/framed.webp",
        portrait:
          "/images/projects/kindle-cover-formatter/device-portrait.webp",
        caption: "cover on a kindle",
      },
      {
        portrait: "/images/projects/kindle-cover-formatter/fit-portrait.webp",
        caption: "fit and background",
      },
      {
        src: "/images/projects/kindle-cover-formatter/start.webp",
        portrait: "/images/projects/kindle-cover-formatter/drop-portrait.webp",
        caption: "drop a cover to start",
      },
    ],
  },
  {
    title: "PokéDex",
    description:
      "A Pokédex to browse, search and filter Pokémon and check their stats, powered by the PokéAPI.",
    stack: "react, javascript, css, vite",
    links: [
      { label: "open app", href: "https://pokedex.gedevcel.dev/" },
      { label: "source", href: "https://github.com/gedevcel/pokedex-api" },
    ],
    images: [
      {
        src: "/images/projects/pokedex/list.webp",
        portrait: "/images/projects/pokedex/list-portrait.webp",
        caption: "pokémon list",
      },
      {
        src: "/images/projects/pokedex/gastly.webp",
        portrait: "/images/projects/pokedex/gastly-portrait.webp",
        caption: "gastly's stats",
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
        src: "/images/projects/unix-system-scripts/user-stats.webp",
        portrait:
          "/images/projects/unix-system-scripts/user-stats-portrait.webp",
        caption: "user_stats.sh, logins and cpu per user",
      },
      {
        src: "/images/projects/unix-system-scripts/ocupation.webp",
        portrait:
          "/images/projects/unix-system-scripts/ocupation-portrait.webp",
        caption: "ocupation.sh, disk usage limits",
      },
      {
        src: "/images/projects/unix-system-scripts/class-act.webp",
        portrait:
          "/images/projects/unix-system-scripts/class-act-portrait.webp",
        caption: "class_act.sh, recent file activity",
      },
    ],
  },
] as const;
