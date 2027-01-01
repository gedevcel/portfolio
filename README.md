# gerard doncel • portfolio

My personal site: who I am, what I've built and where I've worked. Live at [gerarddoncel.com](https://www.gerarddoncel.com).

![Home page](docs/home.webp)

| Projects | Gallery |
| --- | --- |
| ![Projects page](docs/projects.webp) | ![Project gallery](docs/gallery.webp) |

<p align="center">
  <img src="docs/home-mobile.webp" width="30%" alt="Home page on a phone">
  <img src="docs/projects-mobile.webp" width="30%" alt="Projects page on a phone">
  <img src="docs/gallery-mobile.webp" width="30%" alt="Project gallery on a phone">
</p>

## Stack

Next.js 16, React 19, TypeScript and Tailwind CSS 4.

## Run it

Needs [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
pnpm start    # serve the production build
pnpm lint
```

## Structure

```
app/                  pages, metadata, icons and global styles
├── page.tsx          /
├── projects/         /projects
└── experience/       /experience
components/
├── home/             home sections and the Barcelona skyline
├── layout/           header, footer, page titles
└── projects/         image gallery
data/
├── projects.ts       every project: text, links and images
└── experience.ts     every job
public/images/        project images and background noise
assets/               original logo and skyline files, not served
docs/                 screenshots for this README
```

## Add a project

1. Put the images in `public/images/projects/<name>/`.
2. Add an entry to `data/projects.ts`.

The first two projects in the list also show up as "Selected work" on the home page.

Each image has a `src` (landscape) and a `portrait` version for phones. Leave out `src` to show it only on phones, or set `center: true` to crop both ends evenly instead of keeping the top.
