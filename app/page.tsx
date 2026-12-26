import { Barcelona } from "@/components/barcelona";
import { Email } from "@/components/email";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PageTitle } from "@/components/page-title";
import { WhatsUp } from "@/components/whats-up";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pt-16 pb-16">
        <PageTitle label="software developer" title="I build things." />
        <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-300">
          Always looking for simplicity, the most effective way to build something.
        </p>
        <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-zinc-500">
          <span>contact</span>
          <span className="inline-flex min-w-0 items-center gap-2 text-zinc-300">
            <span className="break-all sm:break-normal">
              gerard.doncel.gutierrez@gmail.com
            </span>
            <Email email="gerard.doncel.gutierrez@gmail.com" />
          </span>
        </p>
        <Barcelona />
        <WhatsUp />
      </main>
      <Footer />
    </div>
  );
}
