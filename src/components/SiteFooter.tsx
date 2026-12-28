"use client"; // Để payload RSC của từng trang tĩnh không chép lại cả footer (nhẹ hơn vài KB mỗi trang).

import Link from "next/link";
import { cn } from "@/lib/utils";
import { CONTAINER } from "@/lib/site";

const COLUMNS = [
  {
    title: "Library",
    links: [
      { href: "/icons/", label: "All icons" },
      { href: "/docs/", label: "Docs" },
      { href: "/motion/", label: "Animated icons" },
      { href: "/skill/", label: "AI skill" },
      { href: "/changelog/", label: "Changelog" },
    ],
  },
  {
    title: "Project",
    links: [{ href: "/docs/#license", label: "License (MIT)" }],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className={cn(CONTAINER, "grid gap-10 py-12 sm:grid-cols-[2fr_1fr_1fr]")}>
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-semibold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" width={20} height={20} className="size-5" />
            Healing Icons
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            A calm, consistent icon library for product interfaces. Free and open source.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title} className="space-y-3 text-sm">
            <h2 className="font-medium">{col.title}</h2>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-muted-foreground hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={cn(CONTAINER, "flex flex-col gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between")}>
        <p>© {new Date().getFullYear()} Healing Icons. Icons and code released under the MIT License.</p>
        <p>
          Interface design based on{" "}
          <a href="https://icons.kubai.design/" className="underline underline-offset-2 hover:text-foreground" rel="noopener">
            Kubai Icons
          </a>{" "}
          by Kubai087, used with permission.
        </p>
      </div>
    </footer>
  );
}
