import type { Metadata } from "next";
import { Figtree, Young_Serif } from "next/font/google";
import { ConceptLabel } from "@/components/ConceptLabel";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const youngSerif = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-young-serif" });

export const metadata: Metadata = {
  title: "Enclave Gardens Event Center, a design concept",
  description: "A design concept by Faisal. Not the official site.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${figtree.variable} ${youngSerif.variable} antialiased`}>
      <body>
        <ConceptLabel />
        {children}
      </body>
    </html>
  );
}
