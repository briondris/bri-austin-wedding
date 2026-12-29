"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/navLinks";

export default function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden lg:flex gap-8 text-[13px] font-bold tracking-wide uppercase">
      {navLinks.slice(1).map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`pb-1 border-b transition-colors ${
              isActive
                ? "text-offWhite border-offWhite"
                : "text-offWhite border-transparent hover:text-offWhite hover:border-offWhite/50"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
