import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { VisitDetails } from "@/components/VisitDetails";
import { copy } from "@/content/copy";
import { visitPage } from "@/content/pages";

export const metadata: Metadata = { title: "Visit" };

export default function VisitPage() {
  return (
    <main data-light="day">
      <PageIntro headline={visitPage.headline} />
      <VisitDetails />
      <section aria-labelledby="questions" className="mx-auto max-w-page px-4 pt-8 pb-16 lg:px-8 lg:pb-24">
        <div className="bg-card p-5 sm:p-8 lg:grid lg:grid-cols-[2fr_3fr] lg:gap-16 lg:p-12">
          <div>
            <h2 id="questions" className="font-display text-section">
              {visitPage.questionsHeading}
            </h2>
            <p className="mt-3 max-w-prose text-quiet">{visitPage.questionsLine}</p>
          </div>
          <div className="mt-6 lg:mt-0">
            <dl>
              {visitPage.questions.map((question) => (
                <div key={question} className="border-t border-line/50 py-4 first:border-0 first:pt-0">
                  <dt className="text-lg font-semibold">{question}</dt>
                  <dd className="text-quiet">{visitPage.answer}</dd>
                </div>
              ))}
            </dl>
            <Link
              href="/#enquiry"
              className="mt-4 flex min-h-13 items-center justify-center bg-accent px-8 text-lg font-semibold text-on-accent active:translate-y-px sm:inline-flex"
            >
              {copy.ask}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
