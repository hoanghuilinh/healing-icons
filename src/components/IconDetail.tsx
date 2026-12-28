"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { STYLES, STYLE_LABELS, type IconMeta, type StyleId } from "@/lib/icon-types";
import { categoryLabel, useIconBody, useIconMeta } from "@/lib/icon-data";
import { relatedIcons } from "@/lib/related";
import { track } from "@vercel/analytics";
// Icon / style có từ bản gói nào (sau 1.0.0), do workflow Packages auto ghi: tab npm nhắc cần bản đó trở lên.
import PACKAGE_SINCE from "../../data/package-since.json";
import ALSO_25D from "@/generated/icons-2-5d-flat.json";
import { svg25dPath } from "@/lib/icons-25d-path";
import { colorValueOf, tintAttrs, PNG_DEFAULT_COLOR, buildSvg, copyText, downloadBlob, svgDataUri, svgToJsx, svgToPng, packageSnippet, FRAMEWORKS, type Framework } from "@/lib/svg-tools";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { UiIcon } from "@/components/UiIcon";
import { IconGlyph } from "@/components/IconGlyph";
import type { ColorId } from "@/components/IconToolbar";
import { SegmentedControl } from "@/components/SegmentedControl";
import { playIcon } from "@/lib/motion-play";
import { useStoredState } from "@/lib/stored-state";
import { animatedSvg, exportSpecFor, type Trigger } from "@/lib/motion-export";
import { lottieOf } from "@/lib/motion-lottie";
import { LottiePreview } from "@/components/LottiePreview";

type CodeTab = "svg" | "react" | "npm" | "data-uri" | "animated";
const TABS: { id: CodeTab; label: string }[] = [
  { id: "svg", label: "SVG" },
  { id: "react", label: "React" },
  { id: "npm", label: "npm" },
  { id: "data-uri", label: "Data URI" },
  { id: "animated", label: "Animated" },
];
const TRIGGERS: { value: Trigger; label: string }[] = [
  { value: "loop", label: "Loop" },
  { value: "once", label: "Once" },
  { value: "hover", label: "Hover" },
];
const PREVIEW_SIZES = [16, 24, 32, 48];
const EXPORT_SIZE = 24;
const PNG_SIZE = 256;

/** Nội dung chi tiết một icon: dùng trong hộp thoại và trang /icons/<tên>. */
export function IconDetail({
  icon,
  style,
  onStyle,
  color,
  titleAs: Title = "h2",
  showPageLink = true,
  onPickRelated,
  stickyCopy = false,
}: {
  icon: IconMeta;
  style: StyleId;
  onStyle: (s: StyleId) => void;
  color: ColorId;
  titleAs?: "h1" | "h2";
  showPageLink?: boolean;
  /** Bấm icon liên quan: trong hộp thoại thì đổi icon tại chỗ; không truyền thì mở trang icon. */
  onPickRelated?: (name: string) => void;
  /** Trang icon trên điện thoại: khi nút Copy SVG trôi khỏi màn hình, hiện thanh Copy SVG dính đáy. */
  stickyCopy?: boolean;
}) {
  const activeStyle = icon.s.includes(style) ? style : icon.s[0];
  const body = useIconBody(activeStyle, icon.c, icon.n);
  const [tab, setTab] = useState<CodeTab>("svg");
  const colorValue = colorValueOf(color);
  const svg = body ? buildSvg(body, { size: EXPORT_SIZE, color: colorValue }) : "";
  const [trigger, setTrigger] = useState<Trigger>("loop");
  const [framework, setFramework] = useStoredState<Framework>("hi:framework", "react", (v): v is Framework => FRAMEWORKS.some((f) => f.value === v));
  // Link thẳng tới một tab code: ?tab=npm (thêm &framework=vue tuỳ chọn), ví dụ từ Docs. Đọc một lần khi mở.
  const tabsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const want = TABS.find((t) => t.id === q.get("tab"))?.id;
    if (!want) return;
    const fw = FRAMEWORKS.find((f) => f.value === q.get("framework"))?.value;
    if (fw) setFramework(fw);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTab(want);
    requestAnimationFrame(() => tabsRef.current?.scrollIntoView({ block: "center" }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [animated, setAnimated] = useState("");
  // Animated SVG cần DOM (đo bộ phận) và dữ liệu keyframe: tính khi mở tab.
  useEffect(() => {
    if (tab !== "animated" || !body) return;
    let live = true;
    void exportSpecFor(icon.n, icon.c, activeStyle).then((spec) => {
      if (live) setAnimated(animatedSvg(body, spec, { id: `${icon.n}-${activeStyle}`, size: EXPORT_SIZE, color: colorValue, trigger }));
    });
    return () => {
      live = false;
    };
  }, [tab, body, icon.n, icon.c, activeStyle, colorValue, trigger]);
  // Lottie: previewColor là màu chữ đang hiển thị (khi người dùng để màu mặc định), null là màu đã chọn cho file.
  const makeLottie = async (previewColor: string | null) => {
      const spec = await exportSpecFor(icon.n, icon.c, activeStyle);
      const name = `${icon.n}${activeStyle === "outline" ? "" : `-${activeStyle}`}`;
      return lottieOf(body ?? "", spec, { name, color: (previewColor && !colorValue ? previewColor : colorValue) ?? PNG_DEFAULT_COLOR, loop: trigger === "loop" });
  };
  const code = !body
    ? ""
    : tab === "svg"
      ? svg
      : tab === "react"
        ? svgToJsx(icon.n, body, { size: EXPORT_SIZE, color: colorValue })
        : tab === "npm"
          ? packageSnippet(framework, icon.n, activeStyle, { size: EXPORT_SIZE, color: colorValue })
          : tab === "animated"
            ? animated
          : svgDataUri(svg);

  // Chuyển động: chạy một lượt khi mở icon / đổi style, rê chuột vào khung xem trước hoặc bấm Play để chạy lại.
  const preview = useRef<HTMLDivElement>(null);
  const play = () => {
    const el = preview.current?.querySelector("svg");
    if (el) void playIcon(el, icon.n, icon.c, activeStyle);
  };
  useEffect(() => {
    if (!body) return;
    const t = window.setTimeout(play, 250);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [body, icon.n, activeStyle]);

  const copy = async (text: string, what: string) => {
    try {
      await copyText(text);
      toast.success(`Copied ${what}`);
    } catch {
      toast.error("Could not copy. Check clipboard permission.");
    }
  };
  const copyRef = useRef<HTMLButtonElement>(null);
  const [copyHidden, setCopyHidden] = useState(false);
  useEffect(() => {
    const el = copyRef.current;
    if (!stickyCopy || !el) return;
    // Chỉ hiện thanh khi nút chính đã cuộn lên trên (không hiện khi nút còn ở dưới, chưa tới).
    // Tới dòng cuối footer thì ẩn lại để không che chữ cuối trang. Trừ 56px header dính ở trên.
    let above = false;
    let footerSeen = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === el) above = !e.isIntersecting && e.boundingClientRect.top < 0;
        else footerSeen = e.isIntersecting;
      }
      setCopyHidden(above && !footerSeen);
    }, { rootMargin: "-56px 0px 0px 0px" });
    io.observe(el);
    const footer = document.querySelector("footer > :last-child");
    if (footer) io.observe(footer);
    return () => io.disconnect();
  }, [stickyCopy]);
  const copySvg = (from: string) => {
    copy(svg, "SVG");
    track("copy_svg", { icon: icon.n, style: activeStyle, from });
  };
  const fileBase = `${icon.n}${activeStyle === "outline" ? "" : `-${activeStyle}`}`;

  return (
    <div>
    <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div {...tintAttrs(color)} className="icon-tint relative flex flex-col items-center justify-between gap-8 bg-muted/60 p-6 md:p-8">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon-sm" aria-label="Play animation" className="absolute top-3 right-3 text-foreground" disabled={!body} onClick={play}>
              <UiIcon name="play" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Play animation</TooltipContent>
        </Tooltip>
        <div ref={preview} onPointerEnter={play} className="flex flex-1 items-center justify-center py-6">
          <IconGlyph name={icon.n} category={icon.c} style={activeStyle} size={96} />
        </div>
        <div className="flex items-end gap-6">
          {PREVIEW_SIZES.map((n) => (
            <div key={n} className="flex flex-col items-center gap-2">
              <IconGlyph name={icon.n} category={icon.c} style={activeStyle} size={n} />
              <span className="text-xs text-muted-foreground tabular-nums">{n}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-5 p-6 md:p-8">
        <div className="space-y-1">
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            <Link href={`/icons/category/${icon.c}/`} className="hover:text-foreground">
              {categoryLabel(icon.c)}
            </Link>
            <UiIcon name="chevron-right" className="size-3.5" />
            <span className="text-foreground">{icon.n}</span>
          </p>
          <div className="flex items-center gap-1">
            <Title className="text-xl font-semibold tracking-tight">{icon.n}</Title>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon-sm" aria-label="Copy name" onClick={() => copy(icon.n, "name")}>
                  <UiIcon name="copy" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Copy name</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Copy link"
                  onClick={() => {
                    copy(`${window.location.origin}/icons/${icon.n}/`, "link");
                    track("copy_link", { icon: icon.n });
                  }}
                >
                  <UiIcon name="link" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Copy link</TooltipContent>
            </Tooltip>
          </div>
        </div>

        <div role="radiogroup" aria-label="Style" className="grid grid-cols-4 gap-2">
          {STYLES.map((s) => {
            const available = icon.s.includes(s);
            return (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={activeStyle === s}
                disabled={!available}
                onClick={() => onStyle(s)}
                {...tintAttrs(color)}
                className="icon-tint flex flex-col items-center gap-1.5 rounded-xl border border-border px-1 py-2.5 text-[11px] text-muted-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 aria-checked:border-foreground aria-checked:text-foreground"
              >
                {available ? <IconGlyph name={icon.n} category={icon.c} style={s} size={20} /> : <span className="size-5" />}
                <span className="truncate">{STYLE_LABELS[s]}</span>
              </button>
            );
          })}
        </div>

        {(ALSO_25D as string[]).includes(icon.n) && (
          <Link
            href={`/2-5d/${icon.n}/`}
            className="flex items-center gap-3 rounded-xl border border-border px-3 py-2 text-sm outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={svg25dPath(icon.n)} alt="" width={28} height={28} className="size-7" />
            <span>Also in 2.5D</span>
            <UiIcon name="chevron-right" className="ml-auto size-3.5 text-muted-foreground" />
          </Link>
        )}

        <div className="space-y-2">
          <Button ref={copyRef} size="lg" className="h-11 w-full" disabled={!body} onClick={() => copySvg("detail")}>
            <UiIcon name="copy" data-icon="inline-start" />
            Copy SVG
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="lg"
              className="h-10"
              disabled={!body}
              onClick={() => {
                downloadBlob(new Blob([svg], { type: "image/svg+xml" }), `${fileBase}.svg`);
                track("download_svg", { icon: icon.n, style: activeStyle });
              }}
            >
              <UiIcon name="download" data-icon="inline-start" />
              SVG
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-10"
              disabled={!body}
              onClick={async () => {
                if (!body) return;
                const png = await svgToPng(buildSvg(body, { size: PNG_SIZE, color: colorValue ?? PNG_DEFAULT_COLOR }), PNG_SIZE);
                downloadBlob(png, `${fileBase}.png`);
                track("download_png", { icon: icon.n, style: activeStyle });
              }}
            >
              <UiIcon name="download" data-icon="inline-start" />
              PNG
            </Button>
          </div>
        </div>

        <div ref={tabsRef} className="space-y-2">
          <Tabs value={tab} onValueChange={(v) => setTab(v as CodeTab)} className="gap-2">
            <TabsList>
              {TABS.map((t) => (
                <TabsTrigger key={t.id} value={t.id}>
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {/* Mỗi tab có vùng nội dung riêng (luôn render, ẩn khi không chọn) để aria-controls trỏ đúng. */}
            {TABS.map(({ id: t }) => (
              <TabsContent key={t} value={t} forceMount className="space-y-2 data-[state=inactive]:hidden">
                {t === tab && t === "npm" && (
                  <div className="space-y-2">
                    <SegmentedControl value={framework} onValue={setFramework} items={FRAMEWORKS} ariaLabel="Framework" />
                    {(PACKAGE_SINCE as Record<string, string>)[`${icon.n}/${activeStyle}`] && (
                      <p className="text-xs text-muted-foreground">
                        Needs <code className="font-mono">@healing-icons/{framework}</code> {(PACKAGE_SINCE as Record<string, string>)[`${icon.n}/${activeStyle}`]} or later.
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      One component per icon, with motion built in (<code className="font-mono">animate</code>: hover, click, mount, loop).{" "}
                      <Link href="/docs/#packages" className="text-foreground underline underline-offset-4">
                        Docs
                      </Link>
                    </p>
                  </div>
                )}
                {t === tab && t === "animated" && (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <SegmentedControl value={trigger} onValue={setTrigger} items={TRIGGERS} ariaLabel="Play animation" />
                      <LottiePreview
                        disabled={!body}
                        make={makeLottie}
                        trigger={trigger}
                        onDownload={(json) => {
                          downloadBlob(new Blob([JSON.stringify(json)], { type: "application/json" }), `${fileBase}.json`);
                          track("download_lottie", { icon: icon.n, style: activeStyle });
                        }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {trigger === "hover" ? "Plays on hover when the SVG is inline in HTML." : "Works in <img>, CSS backgrounds and inline HTML. No JavaScript needed."} Lottie: preview, then download JSON for apps and After Effects (selected color).
                    </p>
                  </div>
                )}
                {t === tab && (
                  <div className="relative rounded-xl border border-border bg-muted/40">
                    <pre tabIndex={0} aria-label="Code" className={cn("max-h-44 overflow-auto rounded-[inherit] p-4 pr-12 font-mono text-xs leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring", tab === "npm" ? "whitespace-pre" : "break-all whitespace-pre-wrap")}>
                      <code>{code}</code>
                    </pre>
                    <Button variant="ghost" size="icon-sm" aria-label="Copy code" className="absolute top-2 right-2 bg-muted/90 backdrop-blur-sm" disabled={!code} onClick={() => {
                        copy(code, tab === "react" ? "React component" : tab === "svg" ? "SVG" : tab === "animated" ? "animated SVG" : tab === "npm" ? `${FRAMEWORKS.find((f) => f.value === framework)!.label} code` : "data URI");
                        if (tab === "npm") track("copy_package", { icon: icon.n, style: activeStyle, framework });
                        if (tab === "animated") track("copy_animated_svg", { icon: icon.n, style: activeStyle, trigger });
                      }}>
                      <UiIcon name="copy" />
                    </Button>
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>

        <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 text-sm", !icon.t.length && "justify-end")}>
          {icon.t.length > 0 && (
            <ul aria-label="Keywords" className="flex min-w-0 flex-1 flex-wrap gap-1.5">
              {icon.t.slice(0, 10).map((t) => (
                <li key={t} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                  {t}
                </li>
              ))}
            </ul>
          )}
          {showPageLink && (
            <Link href={`/icons/${icon.n}/`} className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
              Icon page
              <UiIcon name="chevron-right" className="size-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
    <RelatedIcons icon={icon} style={activeStyle} color={color} onPick={onPickRelated} />
    {stickyCopy && (
      <div
        aria-hidden={!copyHidden}
        inert={!copyHidden}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 p-3 backdrop-blur transition-transform duration-200 motion-reduce:transition-none md:hidden",
          copyHidden ? "translate-y-0" : "translate-y-full",
        )}
      >
        <Button size="lg" className="h-11 w-full" disabled={!body} onClick={() => copySvg("detail-sticky")}>
          <UiIcon name="copy" data-icon="inline-start" />
          Copy {icon.n} SVG
        </Button>
      </div>
    )}
    </div>
  );
}

function RelatedIcons({ icon, style, color, onPick }: { icon: IconMeta; style: StyleId; color: ColorId; onPick?: (name: string) => void }) {
  const meta = useIconMeta();
  const related = useMemo(() => (meta ? relatedIcons(icon, meta) : []), [icon, meta]);
  if (!related.length) return null;
  const tile =
    "flex size-12 items-center justify-center rounded-xl bg-muted/60 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <section aria-label="Related icons" className="border-t border-border p-6 md:px-8">
      <h2 className="mb-3 text-sm font-medium">Related icons</h2>
      <ul {...tintAttrs(color)} className="icon-tint flex flex-wrap gap-2">
        {related.map((m) => {
          const glyph = <IconGlyph name={m.n} category={m.c} style={m.s.includes(style) ? style : m.s[0]} size={20} />;
          return (
            <li key={m.n}>
              <Tooltip>
                <TooltipTrigger asChild>
                  {onPick ? (
                    <button type="button" aria-label={m.n} className={tile} onClick={() => onPick(m.n)}>
                      {glyph}
                    </button>
                  ) : (
                    <Link href={`/icons/${m.n}/`} aria-label={m.n} className={tile}>
                      {glyph}
                    </Link>
                  )}
                </TooltipTrigger>
                <TooltipContent>{m.n}</TooltipContent>
              </Tooltip>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
