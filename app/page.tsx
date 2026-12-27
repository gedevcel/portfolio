import { Barcelona } from "@/components/home/barcelona";
import { Email } from "@/components/home/email";
import { ExperienceSummary } from "@/components/home/experience-summary";
import { SelectedWork } from "@/components/home/selected-work";
import { WhatsUp } from "@/components/home/whats-up";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { email, LetsTalk } from "@/components/layout/lets-talk";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* On phones it fills the screen (minus the 3.75rem header), so the next
            section never shows up cut off. */}
        <section className="flex min-h-[calc(100svh-3.75rem)] flex-col justify-between gap-12 pt-16 pb-16 sm:min-h-0 sm:flex-row sm:flex-wrap sm:items-end sm:justify-start sm:pt-28 sm:pb-24">
          <div className="min-w-0 sm:flex-[999_1_28rem]">
            <p className="font-mono text-sm text-zinc-400">
              software developer · barcelona
            </p>
            <h1 className="mt-5 text-[3.25rem] leading-[0.98] font-medium tracking-[-0.045em] sm:mt-6 sm:text-7xl md:text-[5.5rem] md:leading-[0.95]">
              I build things.
            </h1>
            <p className="mt-6 max-w-[32.5rem] text-lg leading-7 text-zinc-300 sm:mt-8 sm:text-xl sm:leading-8">
              Always looking for simplicity, the most effective way to build
              something.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-sm sm:mt-10">
              <p className="flex min-w-0 items-center gap-2 text-zinc-300">
                <span className="break-all sm:break-normal">{email}</span>
                <Email email={email} />
              </p>
              <a
                href="#work"
                className="text-zinc-400 transition-colors hover:text-white"
              >
                see my work ↓
              </a>
            </div>
          </div>
          <Barcelona className="w-full sm:flex-[1_1_18rem] sm:max-w-[23.75rem]" />
        </section>
        <SelectedWork />
        <ExperienceSummary />
        <WhatsUp />
        <LetsTalk />
      </main>
      <Footer />
    </div>
  );
}
