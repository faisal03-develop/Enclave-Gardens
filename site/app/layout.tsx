import type { Metadata } from "next";
import { Figtree, Young_Serif } from "next/font/google";
import { ConceptLabel } from "@/components/ConceptLabel";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const youngSerif = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-young-serif" });

export const metadata: Metadata = {
  title: {
    default: "Enclave Gardens Event Center, a design concept",
    template: "%s, Enclave Gardens design concept",
  },
  description: "A design concept by Faisal. Not the official site.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${figtree.variable} ${youngSerif.variable} antialiased`}>
      <body>
        <ConceptLabel />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
