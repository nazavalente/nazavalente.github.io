"use client";

import { BrandMark } from "@/components/ui/BrandMark";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  ["Research", "/#research"],
  ["Projects", "/projects"],
  ["Awards", "/achievements"],
  ["Skills", "/#skills"],
  ["Experience", "/experience"],
  ["Certificates", "/certificates"],
  ["Contact", "/contact"]
];

export function Navbar() {
  const pathname = usePathname().replace(/\/$/, "");
  const [open, setOpen] = useState(false);
  return (
    <header className="site-nav sticky top-0 z-40 border-b border-white/10 bg-ink/75 backdrop-blur-xl">
      <nav className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 font-semibold text-white">
          <BrandMark />
          <span className="inline">Nazario J. V. da Cruz</span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map(([label, href]) => (
            <Link key={label} href={href} aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined} className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white">{label}</Link>
          ))}
        </div>
        <button className="focus-ring rounded-lg p-2 text-white lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-ink px-4 py-3 lg:hidden">
          <div className="grid gap-1">
            {navItems.map(([label, href]) => (
              <Link key={label} href={href} aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm text-slate-200 hover:bg-white/8">{label}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
