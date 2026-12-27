import { Barcelona } from "@/components/home/barcelona";
import { Email } from "@/components/home/email";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageTitle } from "@/components/layout/page-title";
import { WhatsUp } from "@/components/home/whats-up";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pt-16 pb-16">
        <PageTitle label="software developer" title="I build things." />
        <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-300">
          Always looking for simplicity, the most effective way to build something.
        </p>
        <div className="mt-12 flex flex-col gap-12">
          <section className="grid gap-x-8 gap-y-3 sm:grid-cols-[12rem_1fr]">
            <h2 className="font-mono text-sm text-zinc-500">contact</h2>
            <p className="flex min-w-0 items-center gap-2 font-mono text-sm text-zinc-300">
              <span className="break-all sm:break-normal">
                gerard.doncel.gutierrez@gmail.com
              </span>
              <Email email="gerard.doncel.gutierrez@gmail.com" />
            </p>
          </section>
          <Barcelona />
          <WhatsUp />
        </div>
      </main>
      <Footer />
    </div>
  );
}
