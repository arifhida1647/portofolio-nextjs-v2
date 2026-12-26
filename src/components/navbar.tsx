import React from "react";
import Link from "next/link";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import { RESUME_URL } from "@/lib/links";

const NAV_MENU: { name: string; href: string; external?: boolean }[] = [
  { name: "Work", href: "/#work" },
  { name: "Experience", href: "/#experience" },
  { name: "Contact", href: "/#contact" },
  ...(RESUME_URL ? [{ name: "Resume", href: RESUME_URL, external: true }] : []),
];

export function Navbar() {
  const [open, setOpen] = React.useState(false);

  const items = NAV_MENU.map(({ name, href, external }) => (
    <li key={name}>
      <Link
        href={href}
        prefetch={external ? false : undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={() => setOpen(false)}
        className="block py-2 font-medium text-ink/75 hover:text-ink"
      >
        {name}
      </Link>
    </li>
  ));

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-ink/10 bg-white px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between py-3">
        <Link href="/" className="text-lg font-bold text-ink">
          Arif Hidayat
        </Link>
        <ul className="hidden items-center gap-8 lg:flex">{items}</ul>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((cur) => !cur)}
          className="p-2 text-ink lg:hidden"
        >
          {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>
      {open && <ul className="border-t border-ink/10 py-3 lg:hidden">{items}</ul>}
    </nav>
  );
}

export default Navbar;
