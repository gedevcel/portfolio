import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-black font-sans text-white antialiased">
        <div className="mx-auto min-h-full w-full max-w-[960px] px-6">
          {children}
        </div>
      </body>
    </html>
  );
}
