"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { zipSync } from "fflate";
import { toast } from "sonner";
import { track } from "@vercel/analytics";
import { cn } from "@/lib/utils";
import { searchIcons, suggestQueries, type Searchable } from "@/lib/search";
import { downloadBlob } from "@/lib/svg-tools";
import { useStoredState } from "@/lib/stored-state";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BackToTop } from "@/components/BackToTop";
import { IconTypeTabs, type IconType } from "@/components/IconTypeTabs";
import { SegmentedControl } from "@/components/SegmentedControl";
import { UiIcon } from "@/components/UiIcon";

const SIZES = [40, 56, 72, 96] as const;

/** Khác nhau giữa các bộ icon nhiều màu; phần còn lại của trang duyệt dùng chung. */
export type ColorSet<T extends Searchable> = {
  type: Exclude<IconType, "2d">;
  label: string;
  base: string;
  icons: T[];
  categories: { slug: string; label: string; count: number }[];
  summary: string;
  /** Khoá nhớ cỡ icon trên lưới. */
  sizeKey: string;
  defaultSize: number;
  src: (name: string) => string;
  /** File cho ZIP: tên file và nội dung. */
  file: (name: string) => Promise<[string, Uint8Array]>;
  zipName: string;
  /** Nút copy nhanh trên ô: chép gì, chép thế nào. */
  copyWhat: string;
  copy: (name: string) => Promise<void>;
  /** Ghi vào thống kê. */
  style: string;
};

/** Trang duyệt bộ 2.5D và 3D: tìm kiếm, cỡ, danh mục, chọn nhiều để tải ZIP. Ảnh là <img loading="lazy"> nên không cần lưới ảo. */
export function ColorIconBrowser<T extends Searchable>({
  set,
  controls,
  detail,
}: {
  set: ColorSet<T>;
  controls?: React.ReactNode;
  detail: (icon: T, onPick: (name: string) => void) => React.ReactNode;
}) {
  const { icons, categories, src } = set;
  const total = icons.length;
  const categoryLabel = useCallback((slug: string) => categories.find((c) => c.slug === slug)?.label ?? slug, [categories]);
  const params = useSearchParams();
  const [query, setQuery] = useState(() => params.get("q") ?? "");
  const deferred = useDeferredValue(query).trim();
  // Lọc theo danh mục (hàng chip và bảng Categories trên màn hình nhỏ); giữ trong URL để chia sẻ được.
  const [picked, setPicked] = useState(() => params.get("category") ?? "");
  const cat = categories.some((c) => c.slug === picked) ? picked : "";
  const [size, setSize] = useStoredState<number>(set.sizeKey, set.defaultSize, (v): v is number => (SIZES as readonly unknown[]).includes(v));
  const [selecting, setSelecting] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [spy, setSpy] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const list = useMemo(() => (deferred ? searchIcons(icons, deferred, categoryLabel) : cat ? icons.filter((i) => i.c === cat) : icons), [icons, deferred, categoryLabel, cat]);
  const groups = useMemo(
    () =>
      deferred
        ? [{ slug: "", label: "", icons: list }]
        : categories.filter((c) => !cat || c.slug === cat).map((c) => ({ slug: c.slug, label: c.label, icons: list.filter((i) => i.c === c.slug) })),
    [deferred, list, categories, cat],
  );
  const suggestions = useMemo(() => (list.length ? [] : suggestQueries(icons, deferred, categoryLabel)), [icons, list.length, deferred, categoryLabel]);

  const setUrl = useCallback((next: Record<string, string | null>) => {
    const sp = new URLSearchParams(window.location.search);
    for (const [k, v] of Object.entries(next)) {
      if (v) sp.set(k, v);
      else sp.delete(k);
    }
    const qs = sp.toString();
    window.history.replaceState(null, "", window.location.pathname + (qs ? `?${qs}` : ""));
  }, []);
  const search = (q: string) => {
    setQuery(q);
    // Tìm luôn quét cả bộ, nên gõ tìm kiếm thì bỏ lọc danh mục.
    if (q) setPicked("");
    setUrl(q ? { q, category: null } : { q: null });
  };
  const filter = (slug: string) => {
    if (query) setQuery("");
    setPicked(slug);
    setUrl({ q: null, category: slug || null });
    if (window.location.hash) window.history.replaceState(null, "", window.location.pathname + window.location.search);
    if (pending.current) return; // sidebar tự cuộn tới danh mục
    // Đang cuộn sâu: đưa đầu danh sách mới về ngay dưới hàng chip.
    requestAnimationFrame(() => {
      const el = listRef.current;
      if (el && el.getBoundingClientRect().top < parseFloat(getComputedStyle(el).scrollMarginTop)) el.scrollIntoView({ block: "start", behavior: "instant" });
    });
  };

  useEffect(() => {
    if (list.length || !deferred) return;
    const t = setTimeout(() => track("search_no_results", { q: deferred.toLowerCase().slice(0, 60), set: set.type }), 1500);
    return () => clearTimeout(t);
  }, [list.length, deferred, set.type]);

  // Phím tắt như trang 2D: "/" tìm kiếm, 1 đến 4 đổi cỡ, ←/→ trong hộp thoại là icon trước / sau.
  const openName = params.get("icon");
  const openIcon = openName ? (icons.find((i) => i.n === openName) ?? null) : null;
  const openIndex = openIcon ? list.indexOf(openIcon) : -1;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      if (document.querySelector('[role="dialog"]')) {
        if (openIndex < 0 || t.closest('[role="tablist"],[role="group"],[role="radiogroup"]')) return;
        const next = e.key === "ArrowLeft" ? list[openIndex - 1] : e.key === "ArrowRight" ? list[openIndex + 1] : null;
        if (next) setUrl({ icon: next.n });
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        searchRef.current?.focus();
        return;
      }
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1 && n <= SIZES.length) setSize(SIZES[n - 1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, list, setUrl, setSize]);

  // Danh mục đang xem: nhóm cuối cùng có tiêu đề đã lên tới dưới thanh công cụ.
  useEffect(() => {
    if (deferred) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      let now: string | null = null;
      for (const el of listRef.current?.querySelectorAll<HTMLElement>("section[id]") ?? []) {
        if (el.getBoundingClientRect().top > parseFloat(getComputedStyle(el).scrollMarginTop) + 8) break;
        now = el.id;
      }
      setSpy(now);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [deferred, cat]);
  const active = deferred ? null : spy;
  const sidebarRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = sidebarRef.current;
    const el = box?.querySelector<HTMLElement>("[data-active]");
    if (!box || !el) return;
    const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    if (top < box.scrollTop) box.scrollTop = top - 8;
    else if (top + el.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = top + el.offsetHeight - box.clientHeight + 8;
  }, [active]);

  // Chip đang chọn luôn nằm trong khung nhìn của hàng chip.
  const chipsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = chipsRef.current;
    const el = box?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (box && el) box.scrollLeft = el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2;
  }, [cat, deferred]);

  // Đang tìm hoặc đang lọc mà bấm danh mục ở sidebar: xoá ô tìm, chờ lưới dựng lại rồi mới cuộn tới.
  const pending = useRef<string | null>(null);
  const jump = (slug: string) => {
    document.getElementById(slug)?.scrollIntoView({ block: "start", behavior: "instant" });
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${slug}`);
  };
  // Mở link có #danh-mục (Next chưa có phần tử lúc trình duyệt tự cuộn): cuộn một lần sau khi lưới hiện.
  useEffect(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    if (slug && !new URLSearchParams(window.location.search).get("q")) document.getElementById(slug)?.scrollIntoView({ block: "start", behavior: "instant" });
  }, []);
  useEffect(() => {
    if (deferred || !pending.current) return;
    jump(pending.current);
    pending.current = null;
  }, [deferred, cat]);

  const onCell = (icon: T) => {
    if (!selecting) return setUrl({ icon: icon.n });
    setSelected((prev) => {
      const next = new Set(prev);
      if (!next.delete(icon.n)) next.add(icon.n);
      return next;
    });
  };
  const copyIcon = async (icon: T) => {
    try {
      await set.copy(icon.n);
      toast.success(`Copied ${icon.n}`, { description: set.copyWhat });
      track("copy_svg", { icon: icon.n, style: set.style, from: "grid" });
    } catch {
      toast.error("Could not copy. Check your connection and clipboard permission.");
    }
  };
  const downloadZip = async () => {
    setBusy(true);
    try {
      const names = [...selected];
      const files: Record<string, Uint8Array> = {};
      // Tải từng nhóm 20 file: chọn cả bộ cũng không mở hàng trăm kết nối một lúc.
      for (let i = 0; i < names.length; i += 20)
        await Promise.all(
          names.slice(i, i + 20).map(async (n) => {
            const [name, bytes] = await set.file(n);
            files[name] = bytes;
          }),
        );
      // PNG đã nén sẵn: ép tiếp chỉ tốn thời gian (bộ 3D gần 200 MB).
      downloadBlob(new Blob([zipSync(files, { level: set.type === "3d" ? 0 : 6 }) as BlobPart], { type: "application/zip" }), set.zipName);
      track("download_zip", { count: names.length, style: set.style });
      toast.success(`Downloaded ${names.length} icons`);
    } catch {
      toast.error("Some icons could not be loaded. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  const nav = (onPick?: () => void) => (
    <nav aria-label="Categories" className="space-y-0.5 text-sm">
      {[{ slug: "", label: "All", count: total }, ...categories].map((c) => {
        const on = (cat || (onPick ? "" : (active ?? ""))) === c.slug && !deferred;
        return (
          <a
            key={c.slug}
            href={c.slug ? `#${c.slug}` : set.base}
            data-active={on || undefined}
            aria-current={on ? "location" : undefined}
            onClick={(e) => {
              e.preventDefault();
              if (onPick) {
                onPick();
                return filter(c.slug);
              }
              if (query || cat) {
                pending.current = c.slug || null;
                filter("");
              } else if (c.slug) jump(c.slug);
              if (!c.slug) {
                window.scrollTo({ top: 0, behavior: "instant" });
                window.history.replaceState(null, "", window.location.pathname);
              }
            }}
            className={cn(
              "flex items-center justify-between rounded-lg px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              on && "bg-muted font-medium text-foreground",
            )}
          >
            <span className="truncate">{c.label}</span>
            <span className="text-xs tabular-nums">{c.count}</span>
          </a>
        );
      })}
    </nav>
  );

  return (
    <div className="flex gap-8">
      <aside className="hidden w-56 shrink-0 lg:block">
        <div ref={sidebarRef} className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto overscroll-contain pr-2 pb-6">
          {nav()}
        </div>
      </aside>

      <div className="min-w-0 flex-1 space-y-5">
        <IconTypeTabs current={set.type} query={query} />
        <div className="z-30 bg-background lg:sticky lg:top-14 lg:-mx-2 lg:px-2 lg:pt-2 lg:pb-3">
          <div className="flex flex-wrap items-center gap-3 rounded-3xl border border-border bg-card p-3 sm:p-4">
            <div className="relative min-w-0 basis-full xl:flex-1 xl:basis-0">
              <UiIcon name="search" className="pointer-events-none absolute top-1/2 left-3.5 size-[18px] -translate-y-1/2 text-muted-foreground" />
              <Input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => search(e.target.value)}
                placeholder={`Search ${set.label} icons`}
                aria-label={`Search ${set.label} icons`}
                className="h-11 rounded-xl pr-12 pl-10 text-base sm:text-sm"
              />
              <Kbd className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 sm:inline-flex">/</Kbd>
            </div>
            {controls}
            <SegmentedControl
              ariaLabel="Icon size"
              value={String(size)}
              onValue={(v) => setSize(Number(v))}
              items={SIZES.map((n, i) => ({ value: String(n), label: n, title: `${n}px (press ${i + 1})` }))}
              itemClassName="px-2.5 tabular-nums"
            />
            <div className="ml-auto flex items-center gap-2">
              <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" aria-label="Categories" className="size-10 rounded-xl lg:hidden">
                    <UiIcon name="menu" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72 overflow-y-auto overscroll-contain">
                  <SheetHeader>
                    <SheetTitle>Categories</SheetTitle>
                  </SheetHeader>
                  <div className="px-4 pb-6">{nav(() => setSheetOpen(false))}</div>
                </SheetContent>
              </Sheet>
              <Button
                variant={selecting ? "default" : "outline"}
                className="h-10 rounded-xl px-4"
                aria-pressed={selecting}
                onClick={() => {
                  setSelecting(!selecting);
                  setSelected(new Set());
                }}
              >
                {selecting ? "Done" : "Select"}
              </Button>
            </div>
          </div>
        </div>

        <div
          ref={chipsRef}
          role="group"
          aria-label="Filter by category"
          className="sticky top-14 z-20 -mx-4 flex [scrollbar-width:none] gap-2 overflow-x-auto overscroll-x-contain bg-background px-4 py-2 sm:-mx-6 sm:px-6 lg:hidden [&::-webkit-scrollbar]:hidden"
        >
          {[{ slug: "", label: "All", count: total }, ...categories].map((c) => {
            const on = !deferred && cat === c.slug;
            return (
              <Button key={c.slug} variant={on ? "default" : "outline"} aria-pressed={on} onClick={() => filter(c.slug)} className="h-10 shrink-0 rounded-xl px-3.5">
                {c.label}
                <span className="text-xs tabular-nums opacity-80">{c.count}</span>
              </Button>
            );
          })}
        </div>

        <p className="text-sm text-muted-foreground" aria-live="polite">
          {!deferred && cat ? `${list.length} ${list.length === 1 ? "icon" : "icons"} in ${categoryLabel(cat)}` : deferred ? `${list.length} ${list.length === 1 ? "result" : "results"} for “${deferred}”` : set.summary}
        </p>

        {!list.length && (
          <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border py-16 text-center">
            <UiIcon name="search" className="size-10 text-muted-foreground" />
            <p className="font-medium">No {set.label} icons found</p>
            {suggestions.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2 px-4 text-sm text-muted-foreground">
                Try
                {suggestions.map((q) => (
                  <Button key={q} variant="outline" size="sm" onClick={() => search(q)}>
                    {q}
                  </Button>
                ))}
              </div>
            )}
          </div>
        )}

        <div ref={listRef} className={cn("scroll-mt-32 space-y-8 lg:scroll-mt-44", selecting && "pb-20")}>
          {groups.map((g) => (
            <section key={g.slug} id={g.slug || undefined} aria-label={g.label || undefined} className="scroll-mt-32 lg:scroll-mt-44 xl:scroll-mt-40">
              {g.label && (
                <h2 className="flex items-end gap-2 pb-3 text-sm font-medium">
                  {g.label}
                  <span className="text-muted-foreground tabular-nums">{g.icons.length}</span>
                </h2>
              )}
              <div className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-3">
                {g.icons.map((icon) => (
                  <Cell
                    key={icon.n}
                    name={icon.n}
                    src={src(icon.n)}
                    copyWhat={set.copyWhat}
                    size={size}
                    selecting={selecting}
                    selected={selected.has(icon.n)}
                    onClick={() => onCell(icon)}
                    onCopy={() => copyIcon(icon)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {selecting && (
        <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
          <div className="flex items-center gap-2 rounded-2xl border border-border bg-popover p-2 pl-4 text-sm shadow-lg">
            <span className="whitespace-nowrap tabular-nums">{selected.size} selected</span>
            <Button variant="ghost" size="sm" onClick={() => setSelected(selected.size === list.length ? new Set() : new Set(list.map((i) => i.n)))}>
              {selected.size === list.length ? "Clear" : "Select all"}
            </Button>
            <Button size="sm" disabled={!selected.size || busy} onClick={downloadZip}>
              <UiIcon name="download" data-icon="inline-start" />
              {busy ? "Preparing…" : "Download ZIP"}
            </Button>
          </div>
        </div>
      )}

      <BackToTop className={selecting ? "bottom-20 sm:bottom-24" : undefined} />

      <Dialog open={!!openIcon} onOpenChange={(open) => !open && setUrl({ icon: null })}>
        <DialogContent
          className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto p-0 sm:max-w-3xl"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            (e.currentTarget as HTMLElement).focus();
          }}
        >
          <DialogTitle className="sr-only">{openIcon?.n ?? "Icon"}</DialogTitle>
          <DialogDescription className="sr-only">Preview, copy and download this icon.</DialogDescription>
          {openIcon && detail(openIcon, (n) => setUrl({ icon: n }))}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Cell({
  name,
  src,
  copyWhat,
  size,
  selecting,
  selected,
  onClick,
  onCopy,
}: {
  name: string;
  src: string;
  copyWhat: string;
  size: number;
  selecting: boolean;
  selected: boolean;
  onClick: () => void;
  onCopy: () => void;
}) {
  return (
    <div className="group/cell relative aspect-square">
      <button
        type="button"
        onClick={onClick}
        aria-pressed={selecting ? selected : undefined}
        aria-label={name}
        title={name}
        className={cn(
          "tile-25d flex size-full items-center justify-center rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring",
          selected && "ring-2 ring-foreground",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={size} height={size} loading="lazy" decoding="async" draggable={false} />
        <span className="pointer-events-none absolute inset-x-1.5 bottom-1.5 truncate rounded-md bg-background/90 px-1 text-center text-[11px] text-muted-foreground opacity-0 transition-opacity group-focus-within/cell:opacity-100 group-hover/cell:opacity-100">
          {name}
        </span>
      </button>
      {selecting ? (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-2 right-2 flex size-5 items-center justify-center rounded-md border border-border bg-background",
            selected && "border-foreground bg-foreground text-background",
          )}
        >
          {selected && <UiIcon name="check" className="size-3.5" />}
        </span>
      ) : (
        <button
          type="button"
          onClick={onCopy}
          aria-label={`Copy ${name} ${copyWhat}`}
          title={`Copy ${copyWhat}`}
          className="absolute top-1.5 right-1.5 flex size-7 items-center justify-center rounded-lg bg-background text-muted-foreground opacity-0 shadow-sm transition-opacity outline-none group-hover/cell:opacity-100 hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:hidden"
        >
          <UiIcon name="copy" className="size-3.5" />
        </button>
      )}
    </div>
  );
}
