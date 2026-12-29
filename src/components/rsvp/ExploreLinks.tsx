import Link from "next/link";
import { navLinks } from "@/data/navLinks";

// Same names and order as the menu, minus the page they're already on
const links = navLinks.filter(({ href }) => href !== "/" && href !== "/rsvp");

export default function ExploreLinks() {
  return (
    <nav
      aria-label="More about the wedding"
      className="border-t border-olive/30 pt-6 text-center"
    >
      <h2 className="mb-3 font-display text-2xl text-olive">
        While You&apos;re Here
      </h2>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="block rounded-full border border-olive/50 py-2.5 text-sm font-semibold text-olive transition-colors hover:border-olive hover:bg-olive hover:text-cream"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
