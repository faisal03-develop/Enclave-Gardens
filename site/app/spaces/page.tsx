import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { SpaceCompare } from "@/components/SpaceCompare";
import { spacesPage } from "@/content/pages";

export const metadata: Metadata = { title: "Spaces" };

export default function SpacesPage() {
  return <SpaceCompare intro={<PageIntro headline={spacesPage.headline} line={spacesPage.line} />} />;
}
