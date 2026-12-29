import { copy } from "@/content/copy";

export function ConceptLabel() {
  return (
    <p className="sticky top-0 z-10 bg-label px-4 py-1.5 text-center text-[0.9375rem] leading-5 text-on-label">
      {copy.label}
    </p>
  );
}
