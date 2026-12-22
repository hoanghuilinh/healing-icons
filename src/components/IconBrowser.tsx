"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { zipSync, strToU8 } from "fflate";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { STYLES, type IconMeta, type StyleId } from "@/lib/icon-types";
import { CATEGORIES, TOTAL_ICONS, categoryLabel, loadChunk, useIconMeta } from "@/lib/icon-data";
import { searchIcons, suggestQueries } from "@/lib/search";
import { track } from "@vercel/analytics";
import { useStoredState } from "@/lib/stored-state";
import { playIcon } from "@/lib/motion-play";
import { loadKeyframes } from "@/lib/motion-keyframes";
import { ICON_COLORS, buildSprite, buildSvg, colorValueOf, copyText, downloadBlob, isCustomColor, mixedColor, tintAttrs } from "@/lib/svg-tools";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { UiIcon } from "@/components/UiIcon";
import { IconGlyph } from "@/components/IconGlyph";
import { IconToolbar, SIZE_PRESETS, type ColorId } from "@/components/IconToolbar";
import { IconTypeTabs } from "@/components/IconTypeTabs";
import { IconDialog } from "@/components/IconDialog";
import { BackToTop } from "@/components/BackToTop";

const CELL_MIN = 104;
const SIDEBAR_KEY = "hi:sidebar-scroll";
const GAP = 12;

type Row = { kind: "header"; slug: string; label: string; count: number } | { kind: "icons"; items: IconMeta[] };
const HEADER_H = 52;
const SITE_HEADER_H = 56;

export function IconBrowser({ category = "all" }: { category?: string }) {
  const meta = useIconMeta();
  const params = useSearchParams();
  const [query, setQuery] = useState(() => params.get("q") ?? "");
  const deferredQuery = useDeferredValue(query);
  // Style / màu / cỡ được nhớ (localStorage): giữ khi đổi danh mục và khi quay lại trang.
  const [style, setStyle] = useStoredState<StyleId>("hi:style", "outline", (v): v is StyleId => STYLES.includes(v as StyleId));
  const [color, setColor] = useStoredState<ColorId>(
    "hi:color",
    "mixed",
    (v): v is ColorId => typeof v === "string" && (isCustomColor(v) || ICON_COLORS.some((c) => c.id === v)),
  );
  const [size, setSize] = useStoredState<number>("hi:size", 32, (v): v is number => (SIZE_PRESETS as readonly unknown[]).includes(v));
  const [motion, setMotion] = useStoredState<boolean>("hi:motion", false, (v): v is boolean => typeof v === "boolean");
  // Bật Animation thì tải keyframe riêng của icon (một file, khoảng 100 KB gzip); chưa tải xong thì dùng preset.
  useEffect(() => {
    if (motion) void loadKeyframes();
  }, [motion]);

  // Sidebar danh mục: đổi danh mục là sang trang khác nên sidebar dựng lại; khôi phục vị trí cuộn cũ
  // và nếu mục đang chọn nằm ngoài khung nhìn thì cuộn sidebar (không cuộn trang) tới đúng mục đó.
  const sidebarRef = useRef<HTMLDivElement>(null);
  const saveSidebarScroll = () => {
    if (sidebarRef.current) sessionStorage.setItem(SIDEBAR_KEY, String(sidebarRef.current.scrollTop));
  };
  useLayoutEffect(() => {
    const box = sidebarRef.current;
    if (!box) return;
    box.scrollTop = Number(sessionStorage.getItem(SIDEBAR_KEY) ?? 0);
    const active = box.querySelector<HTMLElement>("[data-active]");
    if (!active) return;
    const top = active.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    if (top < box.scrollTop || top + active.offsetHeight > box.scrollTop + box.clientHeight) {
      box.scrollTop = top - box.clientHeight / 2 + active.offsetHeight / 2;
    }
  }, [category]);
  const [selecting, setSelecting] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sheetOpen, setSheetOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const openName = params.get("icon");

  // Phím tắt: "/" tìm kiếm, ←/→ đổi style, 1 đến 5 đổi cỡ. Bỏ qua khi đang gõ, khi mở hộp thoại
  // (←/→ ở đó là icon trước/sau) và khi focus đang trong một nhóm nút (←/→ là di chuyển trong nhóm).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable) return;
      if (e.key === "/") {
        e.preventDefault();
        searchRef.current?.focus();
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;
      if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && !t.closest('[role="group"],[role="radiogroup"],[role="tablist"]')) {
        e.preventDefault();
        const i = STYLES.indexOf(style) + (e.key === "ArrowRight" ? 1 : -1);
        setStyle(STYLES[(i + STYLES.length) % STYLES.length]);
        return;
      }
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1 && n <= SIZE_PRESETS.length) setSize(SIZE_PRESETS[n - 1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [style, setStyle, setSize]);

  const list = useMemo(() => {
    if (!meta) return [];
    const inCategory = category === "all" ? meta : meta.filter((i) => i.c === category);
    if (deferredQuery.trim()) return searchIcons(inCategory, deferredQuery, categoryLabel);
    // Không tìm kiếm: nhóm theo danh mục (giữ thứ tự danh mục), trong nhóm theo tên.
    const order = new Map(CATEGORIES.map((c, i) => [c.slug, i]));
    return [...inCategory].sort((a, b) => order.get(a.c)! - order.get(b.c)! || a.n.localeCompare(b.n));
  }, [meta, category, deferredQuery]);

  const searching = deferredQuery.trim().length > 0;

  // Không có kết quả: gợi ý từ khoá khác (đồng nghĩa, gần đúng chính tả) trong toàn bộ thư viện.
  const suggestions = useMemo(
    () => (meta && searching && list.length === 0 ? suggestQueries(meta, deferredQuery, categoryLabel) : []),
    [meta, searching, list.length, deferredQuery],
  );
  // Đo từ khoá không ra kết quả (để biết nên vẽ thêm icon gì). Chờ người dùng gõ xong 1,5 giây.
  useEffect(() => {
    if (!meta || !searching || list.length) return;
    const q = deferredQuery.trim().toLowerCase();
    const t = setTimeout(() => track("search_no_results", { q: q.slice(0, 60) }), 1500);
    return () => clearTimeout(t);
  }, [meta, searching, list.length, deferredQuery]);

  // Đo số cột theo chiều rộng khung lưới.
  const gridRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [offset, setOffset] = useState(0);
  useLayoutEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const measure = () => {
      setWidth(el.clientWidth);
      setOffset(el.getBoundingClientRect().top + window.scrollY);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const columns = Math.max(3, Math.floor((width + GAP) / (CELL_MIN + GAP)));
  const cell = width ? (width - GAP * (columns - 1)) / columns : CELL_MIN;

  const rows = useMemo<Row[]>(() => {
    const out: Row[] = [];
    const pushIcons = (items: IconMeta[]) => {
      for (let i = 0; i < items.length; i += columns) out.push({ kind: "icons", items: items.slice(i, i + columns) });
    };
    if (searching || category !== "all") {
      pushIcons(list);
      return out;
    }
    let start = 0;
    while (start < list.length) {
      const c = list[start].c;
      let end = start;
      while (end < list.length && list[end].c === c) end++;
      out.push({ kind: "header", slug: c, label: categoryLabel(c), count: end - start });
      pushIcons(list.slice(start, end));
      start = end;
    }
    return out;
  }, [list, columns, searching, category]);

  const virtualizer = useWindowVirtualizer({
    count: rows.length,
    estimateSize: (i) => (rows[i]?.kind === "header" ? HEADER_H : cell + GAP),
    overscan: 4,
    scrollMargin: offset,
  });
  useEffect(() => virtualizer.measure(), [cell, rows, virtualizer]);

  // ---- Danh mục trong cùng một danh sách (trang All) ----
  // Vị trí đầu mỗi hàng (chiều cao hàng cố định nên tính trước được) và hàng tiêu đề của từng danh mục.
  const rowStarts = useMemo(() => {
    const starts: number[] = [];
    let y = 0;
    for (const r of rows) {
      starts.push(y);
      y += r.kind === "header" ? HEADER_H : cell + GAP;
    }
    return starts;
  }, [rows, cell]);
  const headerRows = useMemo(
    () => rows.flatMap((r, i) => (r.kind === "header" ? [{ slug: r.slug, index: i }] : [])),
    [rows],
  );

  // Phần dính trên đầu (header website + thanh công cụ khi sticky) để biết hàng nào đang ở đầu khung nhìn.
  const toolbarRef = useRef<HTMLDivElement>(null);
  const [stickyH, setStickyH] = useState(SITE_HEADER_H);
  const [stuck, setStuck] = useState(false);
  useLayoutEffect(() => {
    const el = toolbarRef.current;
    if (!el) return;
    const measure = () =>
      setStickyH(SITE_HEADER_H + (getComputedStyle(el).position === "sticky" ? el.offsetHeight : 0));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const onScroll = () => setStuck(getComputedStyle(el).position === "sticky" && el.getBoundingClientRect().top <= SITE_HEADER_H);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Scroll-spy: danh mục của hàng đang ở ngay dưới phần dính.
  const grouped = category === "all" && !searching;
  let spyCategory: string | null = null;
  if (grouped) {
    const y = (virtualizer.scrollOffset ?? 0) + stickyH + 1 - offset;
    for (const h of headerRows) {
      if (rowStarts[h.index] <= y) spyCategory = h.slug;
      else break;
    }
  }

  const pendingJump = useRef<string | null>(null);
  const hashHandled = useRef(false);
  const jumpTo = useCallback(
    (slug: string) => {
      const h = headerRows.find((x) => x.slug === slug);
      if (!h) return;
      window.scrollTo({ top: offset + rowStarts[h.index] - stickyH, behavior: "instant" });
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${slug}`);
    },
    [headerRows, offset, rowStarts, stickyH],
  );
  // Nhảy khi danh sách đã sẵn sàng: link /icons/#slug (từ trang danh mục, link chia sẻ) hoặc vừa xoá ô tìm kiếm.
  useEffect(() => {
    if (!grouped || !width || !headerRows.length) return;
    if (!hashHandled.current) {
      hashHandled.current = true;
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (hash) jumpTo(hash);
    }
    if (pendingJump.current) {
      jumpTo(pendingJump.current);
      pendingJump.current = null;
    }
  }, [grouped, width, headerRows, jumpTo]);

  const onPickCategory = (slug: string | null, e: React.MouseEvent) => {
    if (category !== "all") return; // Trang danh mục riêng: để link đưa về /icons/#slug.
    e.preventDefault();
    if (slug === null) {
      window.scrollTo({ top: 0, behavior: "instant" });
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      return;
    }
    if (searching || query) {
      setQuery("");
      setUrl({ q: null });
      pendingJump.current = slug;
    } else jumpTo(slug);
  };

  // Sidebar đi theo mục đang xem: giữ mục đó trong khung nhìn của sidebar.
  const activeSlug = category !== "all" ? category : spyCategory;
  // Trang All: hash trên URL theo danh mục đang xem, để chép link là mở đúng chỗ.
  useEffect(() => {
    if (category !== "all" || !hashHandled.current) return;
    const url = window.location.pathname + window.location.search + (spyCategory ? `#${spyCategory}` : "");
    if (url !== window.location.pathname + window.location.search + window.location.hash) window.history.replaceState(null, "", url);
  }, [category, spyCategory]);
  useEffect(() => {
    const box = sidebarRef.current;
    const active = box?.querySelector<HTMLElement>("[data-active]");
    if (!box || !active) return;
    const top = active.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    if (top < box.scrollTop) box.scrollTop = top - 8;
    else if (top + active.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = top + active.offsetHeight - box.clientHeight + 8;
  }, [activeSlug]);

  const setUrl = useCallback(
    (next: Record<string, string | null>) => {
      const sp = new URLSearchParams(window.location.search);
      for (const [k, v] of Object.entries(next)) {
        if (v) sp.set(k, v);
        else sp.delete(k);
      }
      const qs = sp.toString();
      // history API: Next đồng bộ useSearchParams mà không tải lại trang.
      window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
    },
    [],
  );

  const openIndex = openName ? list.findIndex((i) => i.n === openName) : -1;
  const openIcon = openName ? (list[openIndex] ?? meta?.find((i) => i.n === openName) ?? null) : null;

  const onCell = (icon: IconMeta) => {
    if (!selecting) return setUrl({ icon: icon.n });
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(icon.n)) next.delete(icon.n);
      else next.add(icon.n);
      return next;
    });
  };

  // Mixed: mỗi icon một màu theo vị trí trong danh sách đang hiện (icon không có trong danh sách: theo tên).
  const indexOf = useMemo(() => new Map(list.map((i, k) => [i.n, k])), [list]);
  const tintOf = (name: string): ColorId => (color === "mixed" ? mixedColor(indexOf.get(name) ?? -1, name) : color);

  // Copy nhanh từ ô lưới: SVG 24px, đúng style và màu đang chọn.
  const copyIcon = async (icon: IconMeta) => {
    const body = (await loadChunk(style, icon.c))[icon.n];
    if (!body) return;
    try {
      await copyText(buildSvg(body, { size: 24, color: colorValueOf(tintOf(icon.n)) }));
      toast.success(`Copied ${icon.n}`, { description: "SVG, 24px" });
      track("copy_svg", { icon: icon.n, style, from: "grid" });
    } catch {
      toast.error("Could not copy. Check clipboard permission.");
    }
  };

  // Thân SVG của các icon đang chọn theo style hiện tại (icon chưa có style này bị bỏ qua).
  const selectedBodies = async () => {
    const items = (meta ?? []).filter((i) => selected.has(i.n));
    const out: { name: string; body: string; color: string | null }[] = [];
    for (const icon of items) {
      const body = (await loadChunk(style, icon.c))[icon.n];
      if (body) out.push({ name: icon.n, body, color: colorValueOf(tintOf(icon.n)) });
    }
    return { out, skipped: items.length - out.length };
  };

  const copySprite = async () => {
    const { out, skipped } = await selectedBodies();
    if (!out.length) return;
    try {
      await copyText(buildSprite(out));
      toast.success(`Copied sprite with ${out.length} icons`, {
        description: skipped ? `${skipped} icons have no ${style} style yet.` : 'Use with <svg><use href="#hi-name"/></svg>',
      });
      track("copy_sprite", { count: out.length, style });
    } catch {
      toast.error("Could not copy. Check clipboard permission.");
    }
  };

  const downloadZip = async () => {
    const files: Record<string, Uint8Array> = {};
    const { out, skipped } = await selectedBodies();
    for (const { name, body, color } of out) files[`${name}.svg`] = strToU8(buildSvg(body, { size, color }));
    downloadBlob(new Blob([zipSync(files) as BlobPart], { type: "application/zip" }), `healing-icons-${style}.zip`);
    track("download_zip", { count: out.length, style });
    toast.success(`Downloaded ${out.length} icons`, {
      description: skipped ? `${skipped} icons have no ${style} style yet.` : undefined,
    });
  };

  // Số icon có style đang chọn, theo danh mục (sidebar đếm theo style, không đếm icon chưa có style này).
  const styleCounts = useMemo(() => {
    if (!meta) return null;
    const out = new Map<string, number>();
    for (const i of meta) if (i.s.includes(style)) out.set(i.c, (out.get(i.c) ?? 0) + 1);
    return out;
  }, [meta, style]);
  const styleTotal = styleCounts ? [...styleCounts.values()].reduce((a, b) => a + b, 0) : TOTAL_ICONS;

  const categoryNav = (onPick?: () => void) => (
    <nav aria-label="Categories" className="space-y-0.5 text-sm">
      <CategoryLink
        href="/icons/"
        active={category === "all" && !activeSlug}
        current={category === "all" ? "page" : undefined}
        label="All"
        count={styleTotal}
        onClick={(e) => {
          onPick?.();
          onPickCategory(null, e);
        }}
      />
      <div className="my-3 h-px bg-border" />
      {CATEGORIES.map((c) => (
        <CategoryLink
          key={c.slug}
          href={`/icons/#${c.slug}`}
          active={activeSlug === c.slug}
          current={category === c.slug ? "page" : activeSlug === c.slug ? "location" : undefined}
          label={c.label}
          count={styleCounts?.get(c.slug) ?? (styleCounts ? 0 : c.count)}
          onClick={(e) => {
            onPick?.();
            onPickCategory(c.slug, e);
          }}
        />
      ))}
    </nav>
  );

  return (
    <div className="flex gap-8">
      <aside className="hidden w-56 shrink-0 lg:block">
        {/* overscroll-contain: cuộn trong sidebar không kéo theo lưới icon khi chạm đầu / cuối. */}
        <div ref={sidebarRef} onScroll={saveSidebarScroll} className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto overscroll-contain pr-2 pb-6">
          {categoryNav()}
        </div>
      </aside>

      <div className="min-w-0 flex-1 space-y-5">
        <IconTypeTabs current="2d" query={query} />
        {/* Thanh công cụ dính dưới header khi cuộn (từ lg; mobile thanh quá cao nên không dính). */}
        <div ref={toolbarRef} data-stuck={stuck || undefined} className="group/toolbar z-30 bg-background lg:sticky lg:top-14 lg:-mx-2 lg:px-2 lg:pt-2 lg:pb-3">
        <IconToolbar
          ref={searchRef}
          query={query}
          onQuery={(q) => {
            setQuery(q);
            setUrl({ q: q || null });
          }}
          style={style}
          onStyle={setStyle}
          color={color}
          onColor={setColor}
          size={size}
          onSize={setSize}
          motion={motion}
          onMotion={setMotion}
          selecting={selecting}
          onSelecting={(on) => {
            setSelecting(on);
            if (!on) setSelected(new Set());
          }}
          categoriesButton={
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="h-10 rounded-xl px-4 lg:hidden">
                  <UiIcon name="menu" data-icon="inline-start" />
                  Categories
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-72 overflow-y-auto overscroll-contain"
                onOpenAutoFocus={(e) => {
                  // Mở sheet thì hiện ngay mục đang chọn thay vì luôn ở đầu danh sách.
                  e.preventDefault();
                  const sheet = e.currentTarget as HTMLElement;
                  requestAnimationFrame(() => sheet.querySelector("[data-active]")?.scrollIntoView({ block: "center" }));
                }}
              >
                <SheetHeader>
                  <SheetTitle>Categories</SheetTitle>
                </SheetHeader>
                <div className="px-4 pb-6">{categoryNav(() => setSheetOpen(false))}</div>
              </SheetContent>
            </Sheet>
          }
        />
        </div>

        <p className="text-sm text-muted-foreground" aria-live="polite">
          {!meta
            ? "Loading icons…"
            : searching
              ? `${list.length.toLocaleString("en-US")} results for “${deferredQuery.trim()}”`
              : `${list.length.toLocaleString("en-US")} icons${category !== "all" ? ` in ${categoryLabel(category)}` : ""}`}
        </p>

        <div ref={gridRef} {...(color === "mixed" ? {} : tintAttrs(color))} className="icon-tint relative">
          {meta && list.length === 0 && (
            <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border py-16 text-center">
              <UiIcon name="search" className="size-10 text-muted-foreground" />
              <p className="font-medium">No icons found</p>
              {suggestions.length > 0 ? (
                <div className="flex flex-wrap items-center justify-center gap-2 px-4 text-sm text-muted-foreground">
                  Try
                  {suggestions.map((q) => (
                    <Button
                      key={q}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setQuery(q);
                        setUrl({ q });
                      }}
                    >
                      {q}
                    </Button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Try another word, or search in all categories.</p>
              )}
            </div>
          )}
          <div style={{ height: virtualizer.getTotalSize() }} className="relative w-full">
            {virtualizer.getVirtualItems().map((v) => {
              const row = rows[v.index];
              return (
                <div
                  key={v.key}
                  className="absolute top-0 left-0 w-full"
                  style={{ transform: `translateY(${v.start - virtualizer.options.scrollMargin}px)` }}
                >
                  {row.kind === "header" ? (
                    <h2 className="flex h-[52px] items-end gap-2 pb-3 text-sm font-medium text-foreground">
                      {row.label}
                      <span className="text-muted-foreground tabular-nums">{row.count}</span>
                    </h2>
                  ) : (
                    <div className="flex" style={{ gap: GAP }}>
                      {row.items.map((icon) => (
                        <IconCell
                          key={icon.n}
                          icon={icon}
                          style={style}
                          size={size}
                          cell={cell}
                          tint={color === "mixed" ? tintOf(icon.n) : undefined}
                          selecting={selecting}
                          motion={motion}
                          selected={selected.has(icon.n)}
                          onClick={() => onCell(icon)}
                          onCopy={() => copyIcon(icon)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {selecting && (
        <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
          <div className="flex items-center gap-2 rounded-2xl border border-border bg-popover p-2 pl-4 text-sm shadow-lg">
            <span className="whitespace-nowrap tabular-nums">{selected.size} selected</span>
            <Button variant="ghost" size="sm" disabled={!selected.size} onClick={() => setSelected(new Set())}>
              Clear
            </Button>
            <Button variant="outline" size="sm" disabled={!selected.size} onClick={copySprite} title="One SVG with a <symbol> per icon">
              <UiIcon name="copy" data-icon="inline-start" />
              <span className="sm:hidden">Sprite</span>
              <span className="hidden sm:inline">Copy sprite</span>
            </Button>
            <Button size="sm" disabled={!selected.size} onClick={downloadZip}>
              <UiIcon name="download" data-icon="inline-start" />
              <span className="sm:hidden">ZIP</span>
              <span className="hidden sm:inline">Download ZIP</span>
            </Button>
          </div>
        </div>
      )}

      <BackToTop className={selecting ? "bottom-20 sm:bottom-24" : undefined} />

      <IconDialog
        icon={openIcon}
        style={style}
        onStyle={setStyle}
        color={openIcon ? tintOf(openIcon.n) : "default"}
        onOpenChange={(open) => !open && setUrl({ icon: null })}
        onPrev={openIndex > 0 ? () => setUrl({ icon: list[openIndex - 1].n }) : undefined}
        onNext={openIndex >= 0 && openIndex < list.length - 1 ? () => setUrl({ icon: list[openIndex + 1].n }) : undefined}
        onPick={(name) => setUrl({ icon: name })}
      />
    </div>
  );
}

function CategoryLink({
  href,
  active,
  current,
  label,
  count,
  onClick,
}: {
  href: string;
  active: boolean;
  current?: "page" | "location";
  label: string;
  count: number;
  onClick?: (e: React.MouseEvent) => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={current}
      data-active={active || undefined}
      className={cn(
        "flex items-center justify-between rounded-lg px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        active && "bg-muted font-medium text-foreground",
      )}
    >
      <span className="truncate">{label}</span>
      <span className="text-xs tabular-nums">{count}</span>
    </Link>
  );
}

function IconCell({
  icon,
  style,
  size,
  cell,
  tint,
  selecting,
  motion,
  selected,
  onClick,
  onCopy,
}: {
  icon: IconMeta;
  style: StyleId;
  size: number;
  cell: number;
  /** Màu riêng của ô (chế độ Mixed). */
  tint?: ColorId;
  selecting: boolean;
  /** Công tắc Animation: rê chuột / chạm vào ô thì icon chạy một lần. */
  motion: boolean;
  selected: boolean;
  onClick: () => void;
  onCopy: () => void;
}) {
  const has = icon.s.includes(style);
  const onEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!motion || !has) return;
    const svg = e.currentTarget.querySelector<SVGSVGElement>("svg.icon-glyph");
    if (!svg) return;
    playIcon(svg, icon.n, icon.c, style);
  };
  return (
    // Ô là một khung chứa 2 nút anh em (mở chi tiết, copy nhanh): không lồng nút trong nút.
    <div
      {...(tint ? tintAttrs(tint) : {})}
      onPointerEnter={onEnter}
      className={cn(tint && "icon-tint", "group/cell relative shrink-0")}
      style={{ width: cell, height: cell, ...(tint ? tintAttrs(tint).style : {}) }}
    >
      <button
        type="button"
        onClick={onClick}
        aria-pressed={selecting ? selected : undefined}
        aria-label={icon.n}
        title={icon.n}
        className={cn(
          "flex size-full items-center justify-center rounded-2xl bg-muted/60 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring group-hover/cell:bg-muted",
          selected && "bg-muted ring-2 ring-foreground",
        )}
      >
        {has ? (
          <IconGlyph name={icon.n} category={icon.c} style={style} size={size} className="icon-glyph" />
        ) : (
          <span className="px-2 text-center text-[11px] leading-tight text-muted-foreground">No {style}</span>
        )}
        <span className="pointer-events-none absolute inset-x-2 bottom-2 truncate text-center text-[11px] text-muted-foreground opacity-0 transition-opacity group-focus-within/cell:opacity-100 group-hover/cell:opacity-100">
          {icon.n}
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
        has && (
          <button
            type="button"
            onClick={onCopy}
            aria-label={`Copy ${icon.n} SVG`}
            title="Copy SVG"
            className="absolute top-1.5 right-1.5 flex size-7 items-center justify-center rounded-lg bg-background text-muted-foreground opacity-0 shadow-sm transition-opacity outline-none group-hover/cell:opacity-100 hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:hidden"
          >
            <UiIcon name="copy" className="size-3.5" />
          </button>
        )
      )}
    </div>
  );
}
