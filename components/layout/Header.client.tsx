"use client";
import site from "@/data/site.json";
import { useEffect, useState } from "react";

type NavItem = { label: string; href: string };

const allowed = new Set<NavItem["label"]>([
  "Home",
  "Products",
  "All Products",
  "About",
  "Contact",
]);

function getNav(): NavItem[] {
  // فقط آیتم‌های مجاز از JSON
  const base: NavItem[] = (site.nav as NavItem[]).filter((n) =>
    allowed.has(n.label)
  );

  // هدف: Home, Products/All Products, (About اختیاری), Contact (#contact fallback)
  const byLabel = new Map<string, NavItem>(base.map((n) => [n.label, n]));

  const desired: Array<NavItem | undefined> = [];
  desired.push(byLabel.get("Home") ?? { label: "Home", href: "/" });
  desired.push(
    byLabel.get("Products") ??
      byLabel.get("All Products") ?? { label: "Products", href: "/products" }
  );
  if (byLabel.get("About")) desired.push(byLabel.get("About"));
  desired.push(
    byLabel.get("Contact") ?? { label: "Contact", href: "#contact" }
  );

  // Dedupe امن + trim تا حداکثر ۴
  const seen = new Set<string>();
  const final: NavItem[] = [];
  for (const item of desired) {
    if (!item) continue; // <-- گارد مهم
    const key = `${item.label}|${item.href}`;
    if (!seen.has(key)) {
      seen.add(key);
      final.push(item);
    }
  }
  return final.slice(0, 4);
}

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onHash = () => setOpen(false);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const nav = getNav();

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur border-b border-black/10">
      <div
        className={`${site.layout.containerMax} mx-auto px-4 flex h-14 sm:h-16 items-center justify-between`}>
        <a href="/" className="inline-flex items-center gap-2 font-semibold">
          <img
            src="/og-image.png"
            alt="Furniture Elixflare logo"
            className="w-7 h-7"
          />
          <span>Furniture Elixflare</span>
        </a>

        <nav className="hidden md:flex gap-6 text-sm">
          {nav.map((n) => (
            <a
              key={`${n.label}|${n.href}`}
              href={n.href}
              className="hover:text-[var(--brand)]">
              {n.label}
            </a>
          ))}
        </nav>

        <button
          className="md:hidden p-2 rounded-lg border border-black/10"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}>
          <span>☰</span>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-black/10">
          <nav
            className={`${site.layout.containerMax} mx-auto px-4 py-3 flex flex-col`}>
            {nav.map((n) => (
              <a
                key={`${n.label}|${n.href}`}
                href={n.href}
                className="py-2"
                onClick={() => setOpen(false)}>
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
