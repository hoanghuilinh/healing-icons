"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { track } from "@vercel/analytics";
import { categoryLabel25d, jsx25d, loadSvg25d, related25d, type Icon25d } from "@/lib/icons-25d";
import { svg25dPath } from "@/lib/icons-25d-path";
import { copyText, downloadBlob, svgToPng } from "@/lib/svg-tools";
import { useStoredState } from "@/lib/stored-state";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/SegmentedControl";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { UiIcon } from "@/components/UiIcon";

const PREVIEW_SIZES = [24, 32, 48, 64];
const PNG_SIZES = [64, 128, 256, 512, 1024] as const;
const CODE_SIZE = 48;
const TABS = [
  { id: "react", label: "React" },
  { id: "html", label: "HTML" },
  { id: "svg", label: "SVG" },
] as const;
type Tab = (typeof TABS)[number]["id"];

/** Chi tiết icon 2.5D: xem trước, copy SVG, tải SVG / PNG nhiều cỡ, code. Không có màu, style, chuyển động như 2D. */
export function Icon25dDetail({
  icon,
  titleAs: Title = "h2",
  showPageLink = true,
  onPickRelated,
}: {
  icon: Icon25d;
  titleAs?: "h1" | "h2";
  showPageLink?: boolean;
  onPickRelated?: (name: string) => void;
}) {
  const [loaded, setLoaded] = useState<{ name: string; svg: string } | null>(null);
  const [tab, setTab] = useState<Tab>("react");
  const [png, setPng] = useStoredState<number>("hi:25d-png", 512, (v): v is number => (PNG_SIZES as readonly unknown[]).includes(v));
  useEffect(() => {
    let live = true;
    loadSvg25d(icon.n).then(
      (svg) => live && setLoaded({ name: icon.n, svg }),
      () => live && toast.error("Could not load this icon. Check your connection."),
    );
    return () => {
      live = false;
    };
  }, [icon.n]);
  const svg = loaded?.name === icon.n ? loaded.svg : "";
  const related = useMemo(() => related25d(icon), [icon]);

  const code = !svg
    ? ""
    : tab === "react"
      ? jsx25d(icon.n, svg, CODE_SIZE)
      : tab === "html"
        ? `<img src="https://healing-icons.vercel.app${svg25dPath(icon.n)}" width="${CODE_SIZE}" height="${CODE_SIZE}" alt="" />`
        : svg;

  const copy = async (text: string, what: string) => {
    try {
      await copyText(text);
      toast.success(`Copied ${what}`);
    } catch {
      toast.error("Could not copy. Check clipboard permission.");
    }
  };
  const tile = "flex size-14 items-center justify-center rounded-xl tile-25d outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <div>
      <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="tile-25d flex flex-col items-center justify-between gap-8 p-6 md:p-8">
          <div className="flex flex-1 items-center justify-center py-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={svg25dPath(icon.n)} alt={`${icon.n} icon`} width={192} height={192} className="size-40 md:size-48" />
          </div>
          <div className="flex items-end gap-6">
            {PREVIEW_SIZES.map((n) => (
              <div key={n} className="flex flex-col items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={svg25dPath(icon.n)} alt="" width={n} height={n} />
                <span className="text-xs text-muted-foreground tabular-nums">{n}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-5 p-6 md:p-8">
          <div className="space-y-1">
            <p className="flex items-center gap-1 text-sm text-muted-foreground">
              <Link href={`/2-5d/#${icon.c}`} className="hover:text-foreground">
                {categoryLabel25d(icon.c)}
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
                      copy(`${window.location.origin}/2-5d/${icon.n}/`, "link");
                      track("copy_link", { icon: icon.n, set: "2.5d" });
                    }}
                  >
                    <UiIcon name="link" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Copy link</TooltipContent>
              </Tooltip>
            </div>
          </div>

          <div className="space-y-2">
            <Button
              size="lg"
              className="h-11 w-full"
              disabled={!svg}
              onClick={() => {
                copy(svg, "SVG");
                track("copy_svg", { icon: icon.n, style: "2.5d", from: "detail" });
              }}
            >
              <UiIcon name="copy" data-icon="inline-start" />
              Copy SVG
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="lg"
                className="h-10"
                disabled={!svg}
                onClick={() => {
                  downloadBlob(new Blob([svg], { type: "image/svg+xml" }), `${icon.n}.svg`);
                  track("download_svg", { icon: icon.n, style: "2.5d" });
                }}
              >
                <UiIcon name="download" data-icon="inline-start" />
                SVG
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-10"
                disabled={!svg}
                onClick={async () => {
                  try {
                    downloadBlob(await svgToPng(svg, png, 1), `${icon.n}-${png}.png`);
                    track("download_png", { icon: icon.n, style: "2.5d", size: png });
                  } catch {
                    toast.error("Could not make the PNG. Try a smaller size.");
                  }
                }}
              >
                <UiIcon name="download" data-icon="inline-start" />
                PNG {png}px
              </Button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-sm text-muted-foreground">
              PNG size
              <SegmentedControl
                ariaLabel="PNG size"
                value={String(png)}
                onValue={(v) => setPng(Number(v))}
                items={PNG_SIZES.map((n) => ({ value: String(n), label: n }))}
                itemClassName="px-2 tabular-nums"
              />
            </div>
          </div>

          <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)} className="gap-2">
            <TabsList>
              {TABS.map((t) => (
                <TabsTrigger key={t.id} value={t.id}>
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {TABS.map(({ id: t }) => (
              <TabsContent key={t} value={t} forceMount className="data-[state=inactive]:hidden">
                {t === tab && (
                  <div className="relative rounded-xl border border-border bg-muted/40">
                    <pre
                      role="region"
                      tabIndex={0}
                      aria-label="Code"
                      className="max-h-36 overflow-auto rounded-[inherit] p-4 pr-12 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <code>{code}</code>
                    </pre>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Copy code"
                      className="absolute top-2 right-2 bg-muted/90 backdrop-blur-sm"
                      disabled={!code}
                      onClick={() => copy(code, tab === "react" ? "React component" : tab === "html" ? "HTML" : "SVG")}
                    >
                      <UiIcon name="copy" />
                    </Button>
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>

          <ul aria-label="Keywords" className="flex flex-wrap gap-1.5">
            {icon.t.map((t) => (
              <li key={t} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                {t}
              </li>
            ))}
          </ul>
          {(icon.f || showPageLink) && (
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
              {icon.f ? <PageLink href={`/icons/${icon.n}/`}>Also in 2D, 4 styles</PageLink> : <span />}
              {showPageLink && <PageLink href={`/2-5d/${icon.n}/`}>Icon page</PageLink>}
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section aria-label="Related icons" className="border-t border-border p-6 md:px-8">
          <h2 className="mb-3 text-sm font-medium">Related icons</h2>
          <ul className="flex flex-wrap gap-2">
            {related.map((r) => {
              // eslint-disable-next-line @next/next/no-img-element
              const img = <img src={svg25dPath(r.n)} alt="" width={36} height={36} loading="lazy" />;
              return (
                <li key={r.n}>
                  {onPickRelated ? (
                    <button type="button" aria-label={r.n} title={r.n} className={tile} onClick={() => onPickRelated(r.n)}>
                      {img}
                    </button>
                  ) : (
                    <Link href={`/2-5d/${r.n}/`} aria-label={r.n} title={r.n} className={tile}>
                      {img}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

function PageLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
      {children}
      <UiIcon name="chevron-right" className="size-3.5" />
    </Link>
  );
}
