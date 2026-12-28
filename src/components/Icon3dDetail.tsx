"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { track } from "@vercel/analytics";
import {
  ANGLES_3D,
  STYLES_3D,
  categoryLabel3d,
  copyPng,
  img3dPath,
  isAngle3d,
  isStyle3d,
  loadImage3d,
  related3d,
  toPng,
  type Angle3d,
  type Icon3d,
  type Style3d,
} from "@/lib/icons-3d";
import { copyText, downloadBlob } from "@/lib/svg-tools";
import { useStoredState } from "@/lib/stored-state";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Icon3dViewer, type Viewer3d } from "@/components/Icon3dViewer";
import { SegmentedControl } from "@/components/SegmentedControl";
import { UiIcon } from "@/components/UiIcon";

const PNG_SIZES = [128, 256, 512, 1024] as const;

/** Chi tiết icon 3D: xoay, đổi phong cách, chép và tải PNG (đúng góc đang xem nếu đã xoay), tải WebP, code. */
export function Icon3dDetail({
  icon,
  titleAs: Title = "h2",
  showPageLink = true,
  onPickRelated,
}: {
  icon: Icon3d;
  titleAs?: "h1" | "h2";
  showPageLink?: boolean;
  onPickRelated?: (name: string) => void;
}) {
  const [style, setStyle] = useStoredState<Style3d>("hi:3d-style", "clay", isStyle3d);
  const [angle, setAngle] = useStoredState<Angle3d>("hi:3d-angle", "angled", isAngle3d);
  const front = !!icon.front && angle === "front";
  const image = img3dPath(icon.n, style, false, front);
  const fileName = `${icon.n}-${style}${front ? "-front" : ""}`;
  const [png, setPng] = useStoredState<number>("hi:3d-png", 512, (v): v is number => (PNG_SIZES as readonly unknown[]).includes(v));
  const [busy, setBusy] = useState(false);
  const viewer = useRef<Viewer3d>(null);
  const related = useMemo(() => related3d(icon), [icon]);
  const code = `<img src="https://healing-icons.vercel.app${image}" width="96" height="96" alt="" />`;

  const makePng = () => viewer.current?.shoot(png) ?? loadImage3d(icon.n, style, front).then((b) => toPng(b, png));
  const copy = async (text: string, what: string) => {
    try {
      await copyText(text);
      toast.success(`Copied ${what}`);
    } catch {
      toast.error("Could not copy. Check clipboard permission.");
    }
  };
  const run = async (job: () => Promise<void>, fail: string) => {
    setBusy(true);
    try {
      await job();
    } catch {
      toast.error(fail);
    } finally {
      setBusy(false);
    }
  };
  const tile = "flex size-16 items-center justify-center rounded-xl tile-25d outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <div>
      <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="tile-25d flex flex-col items-center justify-center gap-6 p-6 md:p-8">
          <Icon3dViewer ref={viewer} icon={icon} style={style} front={front} />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <SegmentedControl ariaLabel="Style" value={style} onValue={setStyle} items={STYLES_3D} />
            {icon.front && <SegmentedControl ariaLabel="Angle" value={angle} onValue={setAngle} items={ANGLES_3D} />}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-5 p-6 md:p-8">
          <div className="space-y-1">
            <p className="flex items-center gap-1 text-sm text-muted-foreground">
              <Link href={`/3d/#${icon.c}`} className="hover:text-foreground">
                {categoryLabel3d(icon.c)}
              </Link>
              <UiIcon name="chevron-right" className="size-3.5" />
              <span className="text-foreground">{icon.n}</span>
            </p>
            <div className="flex items-center gap-1">
              <Title className="text-xl font-semibold tracking-tight">{icon.n}</Title>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Copy link"
                    onClick={() => {
                      copy(`${window.location.origin}/3d/${icon.n}/`, "link");
                      track("copy_link", { icon: icon.n, set: "3d" });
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
              disabled={busy}
              onClick={() =>
                run(async () => {
                  downloadBlob(await makePng(), `${fileName}-${png}.png`);
                  track("download_png", { icon: icon.n, style: `3d-${style}`, size: png });
                }, "Could not make the PNG. Check your connection and try again.")
              }
            >
              <UiIcon name="download" data-icon="inline-start" />
              Download PNG {png}px
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="lg"
                className="h-10"
                disabled={busy}
                onClick={() =>
                  run(async () => {
                    await copyPng(makePng());
                    toast.success("Copied PNG");
                    track("copy_png", { icon: icon.n, style: `3d-${style}` });
                  }, "Could not copy the image. Download it instead.")
                }
              >
                <UiIcon name="copy" data-icon="inline-start" />
                Copy PNG
              </Button>
              <Button asChild variant="outline" size="lg" className="h-10">
                <a
                  href={image}
                  download={`${fileName}.webp`}
                  onClick={() => track("download_webp", { icon: icon.n, style: `3d-${style}` })}
                >
                  <UiIcon name="download" data-icon="inline-start" />
                  WebP
                </a>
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
            <p className="text-sm text-muted-foreground">Rotate the icon first and the PNG keeps that angle. Background is transparent.</p>
          </div>

          <div className="relative rounded-xl border border-border bg-muted/40">
            <pre
              role="region"
              tabIndex={0}
              aria-label="HTML code"
              className="max-h-36 overflow-auto rounded-[inherit] p-4 pr-12 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <code>{code}</code>
            </pre>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Copy HTML"
              className="absolute top-2 right-2 bg-muted/90 backdrop-blur-sm"
              onClick={() => copy(code, "HTML")}
            >
              <UiIcon name="copy" />
            </Button>
          </div>

          <ul aria-label="Keywords" className="flex flex-wrap gap-1.5">
            {icon.t.map((t) => (
              <li key={t} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                {t}
              </li>
            ))}
          </ul>
          {showPageLink && (
            <Link href={`/3d/${icon.n}/`} className="flex items-center gap-1 self-end text-sm text-muted-foreground hover:text-foreground">
              Icon page
              <UiIcon name="chevron-right" className="size-3.5" />
            </Link>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section aria-label="Related icons" className="border-t border-border p-6 md:px-8">
          <h2 className="mb-3 text-sm font-medium">Related icons</h2>
          <ul className="flex flex-wrap gap-2">
            {related.map((r) => {
              // eslint-disable-next-line @next/next/no-img-element
              const img = <img src={img3dPath(r.n, style, true)} alt="" width={48} height={48} loading="lazy" />;
              return (
                <li key={r.n}>
                  {onPickRelated ? (
                    <button type="button" aria-label={r.n} title={r.n} className={tile} onClick={() => onPickRelated(r.n)}>
                      {img}
                    </button>
                  ) : (
                    <Link href={`/3d/${r.n}/`} aria-label={r.n} title={r.n} className={tile}>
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
