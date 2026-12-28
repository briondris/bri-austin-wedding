import Link from "next/link";
import { features } from "@/config/features";

const links = [
  { href: "/details", label: "Weekend details", enabled: features.details },
  { href: "/questions", label: "Q&A", enabled: true },
  { href: "/lodging", label: "Places to stay", enabled: true },
  { href: "/thingstodo", label: "Things to do", enabled: true },
  { href: "/photos", label: "Engagement photos", enabled: true },
  { href: "/registry", label: "Registry", enabled: features.registry },
].filter((link) => link.enabled);

export default function ExploreLinks() {
  return (
    <nav
      aria-label="More about the wedding"
      className="mt-8 border-t border-olive/30 pt-8 text-center"
    >
      <h2 className="mb-5 font-display text-3xl text-olive">
        While You&apos;re Here
      </h2>
      <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="border-b border-bloodOrange pb-1 text-sm font-bold uppercase tracking-widest text-bloodOrange transition-colors hover:border-olive hover:text-olive"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
