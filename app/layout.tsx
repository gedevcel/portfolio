import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gerarddoncel.dev"),
  title: {
    default: "Gerard Doncel • Software Developer",
    template: "%s • Gerard Doncel",
  },
  description:
    "Software developer based in Barcelona, working with PHP, Laravel, React and TypeScript. Always looking for simplicity, the most effective way to build something.",
  authors: [{ name: "Gerard Doncel" }],
  // "./" resolves to the URL of each page. Pages only set title and description.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Gerard Doncel",
    locale: "en_US",
    url: "./",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="h-full">
      <body className="min-h-full bg-black font-sans text-white antialiased">
        <div className="mx-auto min-h-full w-full max-w-[960px] px-6">
          {children}
        </div>
      </body>
    </html>
  );
}
