import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "CallRight — Document Your HVAC Service Call",
  description:
    "Free guided tool to document HVAC service call issues, spot patterns, and get strategic text message scripts. Built by a Master Electrician.",
  openGraph: {
    title: "CallRight — Did Your HVAC Service Call Go Wrong?",
    description:
      "Document what happened, spot what doesn't add up, and know what questions to ask. Free, no signup required.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-offwhite text-charcoal">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
