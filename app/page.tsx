import { Barcelona } from "@/components/barcelona";
import { CopyEmail } from "@/components/copy-email";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { WhatsUp } from "@/components/whats-up";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pt-16 pb-16">
        <p className="font-mono text-sm text-zinc-500">software developer</p>
        <h1 className="mt-4 max-w-md text-3xl font-medium leading-tight tracking-tight">
          I build things.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-300">
          I look for simplicity. In the end, it's the most effective way to build something.
        </p>
        <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-zinc-500">
          <span>contact</span>
          <span className="inline-flex min-w-0 items-center gap-2 text-zinc-300">
            <span className="break-all sm:break-normal">
              gerard.doncel.gutierrez@gmail.com
            </span>
            <CopyEmail email="gerard.doncel.gutierrez@gmail.com" />
          </span>
        </p>
        <Barcelona />
        <WhatsUp />
      </main>
      <Footer />
    </div>
  );
}
