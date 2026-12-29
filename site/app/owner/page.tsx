import type { Metadata } from "next";
import { OwnerBoard } from "@/components/OwnerBoard";
import { copy } from "@/content/copy";

export const metadata: Metadata = { title: { absolute: copy.owner.title } };

export default function OwnerPage() {
  return <OwnerBoard />;
}
