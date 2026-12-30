import Link from "next/link";
import { copy } from "@/content/copy";
import { site } from "@/content/pages";
import { business } from "@/lib/business";

const link = "inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline";

export function SiteFooter() {
  return (
    <footer data-light="dusk" className="border-t border-line/50">
      <div className="mx-auto grid max-w-page gap-x-16 gap-y-8 px-4 py-12 md:grid-cols-[1fr_auto] lg:px-8 lg:py-16">
        <ul className="grid grid-cols-2 gap-x-8 sm:flex sm:flex-wrap">
          {site.links.map(({ href, text }) => (
            <li key={href}>
              <Link href={href} className={link}>
                {text}
              </Link>
            </li>
          ))}
        </ul>
        <a href={`tel:${business.phone}`} className={`${link} justify-self-start text-lg font-semibold tabular-nums`}>
          {business.phone_display}
        </a>
        <p className="self-center text-quiet">{copy.footer.credit}</p>
        <Link href="/owner" className={`${link} justify-self-start text-quiet underline`}>
          {copy.footer.owner}
        </Link>
      </div>
    </footer>
  );
}
