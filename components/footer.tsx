export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5 font-mono text-sm">
      <p className="flex items-center gap-4">
        <span className="leading-none">© 2026 gerard doncel</span>
      </p>
      <nav className="flex gap-4">
        <a
          href="https://github.com/gedevcel"
          className="text-zinc-500 transition-colors hover:text-white"
        >
          github
        </a>
        <a
          href="https://www.linkedin.com/in/gerard-doncel-gutierrez/"
          className="text-zinc-500 transition-colors hover:text-white"
        >
          linkedin
        </a>
      </nav>
    </footer>
  );
}
