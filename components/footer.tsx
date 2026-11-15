export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5 font-mono text-sm">
      <p className="flex items-center gap-4">
        <span className="leading-none">© 2026 Gerard Doncel</span>
        <span className="flex items-center gap-1">
          <img
            src="/gengar.png"
            alt=""
            width={32}
            height={24}
            className="block h-6 w-8 shrink-0 -translate-y-px [image-rendering:pixelated]"
          />
          <img
            src="/bulbasaur.png"
            alt=""
            width={32}
            height={24}
            className="block h-6 w-8 shrink-0 -translate-y-px [image-rendering:pixelated]"
          />
          <img
            src="/charmander.png"
            alt=""
            width={32}
            height={24}
            className="block h-6 w-8 shrink-0 -translate-y-px [image-rendering:pixelated]"
          />
          <img
            src="/squirtle.png"
            alt=""
            width={32}
            height={24}
            className="block h-6 w-8 shrink-0 -translate-y-px [image-rendering:pixelated]"
          />
        </span>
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
