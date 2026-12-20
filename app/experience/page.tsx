import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export default function Experience() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pt-16 pb-16">
        <h1 className="max-w-md text-3xl font-medium leading-tight tracking-tight">
          experience
        </h1>
      </main>
      <Footer />
    </div>
  );
}
