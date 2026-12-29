/** The headline and one line at the top of a page. */
export function PageIntro({ headline, line }: { headline: string; line?: string }) {
  return (
    <div className="mx-auto max-w-page px-4 pt-6 lg:px-8 lg:pt-12">
      <h1 className="max-w-[18ch] font-display text-headline">{headline}</h1>
      {line && <p className="mt-3 max-w-prose text-lg text-quiet">{line}</p>}
    </div>
  );
}
