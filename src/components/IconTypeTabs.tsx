import Link from "next/link";
import { cn } from "@/lib/utils";
import { TOTAL_ICONS } from "@/lib/site";
import count25d from "@/generated/icons-2-5d-total.json";
import count3d from "@/generated/icons-3d-total.json";

const TYPES = [
  { id: "2d", href: "/icons/", label: "2D", count: TOTAL_ICONS },
  { id: "2.5d", href: "/2-5d/", label: "2.5D", count: count25d.total },
  { id: "3d", href: "/3d/", label: "3D", count: count3d.total },
] as const;
export type IconType = (typeof TYPES)[number]["id"];

/** Chuyển giữa các bộ icon (2D, 2.5D, 3D). Là link, mỗi bộ một trang; từ đang tìm được mang theo. */
export function IconTypeTabs({ current, query = "" }: { current: IconType; query?: string }) {
  const qs = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
  return (
    <nav aria-label="Icon type" className="inline-flex gap-1 rounded-xl bg-muted p-1">
      {TYPES.map((t) => (
        <Link
          key={t.id}
          href={t.href + qs}
          aria-current={t.id === current ? "page" : undefined}
          className={cn(
            "flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
            t.id === current && "bg-background text-foreground shadow-sm",
          )}
        >
          {t.label}
          <span className="text-xs font-normal text-muted-foreground tabular-nums">{t.count.toLocaleString("en-US")}</span>
        </Link>
      ))}
    </nav>
  );
}
