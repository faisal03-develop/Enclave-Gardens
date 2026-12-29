import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { notFoundPage } from "@/content/pages";

export default function NotFound() {
  return (
    <main data-light="day" className="min-h-[60dvh] pb-16">
      <PageIntro headline={notFoundPage.headline} line={notFoundPage.line} />
      <p className="mx-auto max-w-page px-4 pt-4 lg:px-8">
        <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">
          {notFoundPage.link}
        </Link>
      </p>
    </main>
  );
}
