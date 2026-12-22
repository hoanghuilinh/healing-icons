"use client";

import { useEffect, useRef, useState } from "react";
import type { StyleId } from "@/lib/icon-types";
import { STYLES, STYLE_LABELS } from "@/lib/icon-types";
import { loadKeyframes, playKeyframes, type KeyframeSpec } from "@/lib/motion-keyframes";
import { specFor } from "@/lib/motion-play";
import { SegmentedControl } from "@/components/SegmentedControl";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UiIcon } from "@/components/UiIcon";

// Trang /motion/: tối đa 12 icon có animation riêng (giới hạn hiệu năng, docs/motion-rules.md).
// Mở trang thì chạy lần lượt một lượt; rê chuột / chạm vào ô thì chạy lại ô đó.
// Mỗi ô có nút Replay (bàn phím, màn hình cảm ứng) và tên là link sang trang chi tiết icon.
export function MotionShowcase({ icons }: { icons: { n: string; b: Partial<Record<StyleId, string>> }[] }) {
  const [style, setStyle] = useState<StyleId>("outline-duo");
  const [specs, setSpecs] = useState<Record<string, KeyframeSpec> | null>(null);
  const grid = useRef<HTMLUListElement>(null);
  useEffect(() => {
    void loadKeyframes().then(setSpecs);
  }, []);
  const play = (svg: SVGSVGElement | null, name: string) => {
    // specFor: đúng spec theo style (trường styles) và hệ số fit, như lưới icon và Animated SVG.
    if (svg && specs) playKeyframes(svg, specFor(name, "", style));
  };
  const playAll = () => {
    grid.current?.querySelectorAll<SVGSVGElement>("svg[data-name]").forEach((svg, i) => {
      window.setTimeout(() => play(svg, svg.dataset.name!), i * 120);
    });
  };
  // Chạy một lượt khi dữ liệu sẵn sàng và mỗi lần đổi style.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (specs) playAll(); }, [specs, style]);
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <SegmentedControl
          value={style}
          onValue={setStyle}
          ariaLabel="Icon style"
          items={STYLES.map((s) => ({ value: s, label: STYLE_LABELS[s] }))}
        />
        <Button variant="outline" onClick={playAll}>
          Play all
        </Button>
      </div>
      <ul ref={grid} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {icons.map((icon) => {
          const body = icon.b[style] ?? icon.b.outline!;
          return (
            <li
              key={icon.n}
              onPointerEnter={(e) => e.pointerType === "mouse" && play(e.currentTarget.querySelector("svg[data-name]"), icon.n)}
              onClick={(e) => {
                if (!(e.target as HTMLElement).closest("a,button")) play(e.currentTarget.querySelector("svg[data-name]"), icon.n);
              }}
              className="relative flex aspect-square flex-col items-center justify-center gap-4 rounded-3xl bg-muted/60 transition-colors hover:bg-muted"
            >
              <svg
                key={style}
                data-name={icon.n}
                viewBox="0 0 18 18"
                className="size-16 overflow-visible"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: body }}
              />
              <Link
                href={`/icons/${icon.n}/`}
                className="rounded-md text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring"
              >
                {icon.n}
              </Link>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Replay ${icon.n}`}
                className="absolute top-2 right-2"
                onClick={(e) => play(e.currentTarget.parentElement!.querySelector("svg[data-name]"), icon.n)}
              >
                <UiIcon name="play" />
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
