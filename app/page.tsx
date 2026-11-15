import { Barcelona } from "@/components/barcelona";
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
          I build web applications.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-300">
          Computer engineer. A few years with PHP and Laravel, and lately
          JavaScript, React and TypeScript.
        </p>
        <p className="mt-4 max-w-lg text-lg leading-8 text-zinc-500">
          It started at 15, with a Raspberry Pi.
        </p>
        <Barcelona />
        <WhatsUp />
      </main>
      <Footer />
    </div>
  );
}
