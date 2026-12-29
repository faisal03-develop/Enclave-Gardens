import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { PhotoRow } from "@/components/PhotoRow";
import { galleryPage } from "@/content/pages";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <main data-light="dusk" className="pb-16 lg:pb-24">
      <PageIntro headline={galleryPage.headline} line={galleryPage.line} />
      {(["garden", "hall", "events"] as const).map((name) => (
        <section key={name} aria-labelledby={`photos-${name}`} className="mx-auto max-w-page px-4 pt-12 lg:px-8 lg:pt-16">
          <h2 id={`photos-${name}`} className="mb-5 font-display text-section">
            {galleryPage[name].heading}
          </h2>
          <PhotoRow photos={galleryPage[name].photos} wideFirst={name === "hall"} />
        </section>
      ))}
    </main>
  );
}
