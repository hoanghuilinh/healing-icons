"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { CONTAINER } from "@/lib/site";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV = [
  { href: "/icons/", label: "Icons", also: "/2-5d" },
  { href: "/docs/", label: "Docs" },
  { href: "/skill/", label: "AI skill" },
];

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className={cn(CONTAINER, "flex h-14 items-center gap-2")}>
        <Link href="/" className="mr-2 flex items-center gap-2 rounded-lg font-semibold tracking-tight whitespace-nowrap sm:mr-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={24} height={24} className="size-6" />
          {/* Màn hẹp chỉ hiện logo để menu đủ chỗ trên một hàng */}
          <span className="max-sm:sr-only">Healing Icons</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.href.slice(0, -1)) || (item.also !== undefined && pathname.startsWith(item.also));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-2.5 py-1.5 whitespace-nowrap text-muted-foreground sm:px-3 transition-colors hover:text-foreground",
                  active && "bg-muted text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
