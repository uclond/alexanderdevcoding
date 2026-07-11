"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { MenuIcon, CloseIcon, OrbitIcon } from "./icons";

const navLinks = [
  { href: "/#work", label: "Работы" },
  { href: "/#services", label: "Возможности" },
  { href: "/#process", label: "Процесс" },
  { href: "/#contact", label: "Контакты" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-2xl border border-border-strong bg-bg-elevated/90 px-5 py-3 shadow-lg backdrop-blur-xl sm:mx-4 lg:mx-auto">
        <Link href="/" className="flex items-center gap-2 text-ink" onClick={() => setOpen(false)}>
          <OrbitIcon className="h-5 w-5 text-accent" />
          <span className="text-[15px] font-semibold tracking-tight">{siteConfig.brand}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#contact"
          className="hidden rounded-full accent-gradient px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-[1.03] md:inline-block"
        >
          Обсудить проект
        </Link>

        <button
          type="button"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          className="text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="mx-3 mt-2 flex flex-col gap-1 rounded-2xl border border-border-strong bg-bg-elevated/95 p-3 shadow-2xl backdrop-blur-xl md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-2.5 text-sm text-ink-soft hover:bg-surface-hover hover:text-ink"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="mt-1 rounded-xl accent-gradient px-3 py-2.5 text-center text-sm font-medium text-white"
            onClick={() => setOpen(false)}
          >
            Обсудить проект
          </Link>
        </div>
      )}
    </header>
  );
}
