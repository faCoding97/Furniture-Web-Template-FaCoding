"use client";
import site from "@/data/site.json";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const allowed = new Set([
  "Home",
  "Products",
  "All Products",
  "About",
  "Contact",
]);

function getNav() {
  const base = site.nav.filter((n) => allowed.has(n.label));
  // Enforce 3–4 links: Home, Products, optional About, Contact (#contact preferred)
  const desired = [];
  const byLabel = new Map(base.map((n) => [n.label, n]));
  desired.push(byLabel.get("Home") ?? { label: "Home", href: "/" });
  desired.push(
    byLabel.get("Products") ??
      byLabel.get("All Products") ?? { label: "Products", href: "/products" }
  );
  if (byLabel.get("About")) desired.push(byLabel.get("About"));
  desired.push(
    byLabel.get("Contact") ?? { label: "Contact", href: "#contact" }
  );
  // Deduplicate and trim to max 4
  const seen = new Set();
  const final = [];
  for (const item of desired) {
    const key = item.label + "|" + item.href;
    if (!seen.has(key) && item) {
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
              key={n.label}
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
          <span className="i">☰</span>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-black/10">
          <nav
            className={`${site.layout.containerMax} mx-auto px-4 py-3 flex flex-col`}>
            {nav.map((n) => (
              <a
                key={n.label}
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
