"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { VIEW_BOX } from "@/lib/icon-types";
import { loadKeyframes, playKeyframes, keyframesFor } from "@/lib/motion-keyframes";

// Trang chủ, mục "In motion": 6 icon có keyframe riêng. Chạy lần lượt một lượt khi cuộn tới (tải keyframe lúc đó),
// rê chuột vào ô thì chạy lại. Máy bật giảm chuyển động: playKeyframes tự đứng yên.
export function HomeMotion({ icons }: { icons: { n: string; body: string }[] }) {
  const list = useRef<HTMLUListElement>(null);
  const play = (svg: SVGSVGElement | null | undefined, name: string) => {
    const spec = keyframesFor(name);
    if (svg && spec) playKeyframes(svg, spec);
  };
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        void loadKeyframes().then(() => {
          el.querySelectorAll<SVGSVGElement>("svg[data-name]").forEach((svg, i) => {
            window.setTimeout(() => play(svg, svg.dataset.name!), i * 140);
          });
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <ul ref={list} className="grid grid-cols-3 gap-3 sm:grid-cols-6">
      {icons.map((icon) => (
        <li key={icon.n}>
          <Link
            href={`/icons/${icon.n}/`}
            onPointerEnter={(e) => {
              if (e.pointerType !== "mouse") return;
              const svg = e.currentTarget.querySelector<SVGSVGElement>("svg[data-name]");
              void loadKeyframes().then(() => play(svg, icon.n));
            }}
            className="flex aspect-square flex-col items-center justify-center gap-3 rounded-3xl bg-muted/60 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg
              data-name={icon.n}
              viewBox={VIEW_BOX}
              className="size-12 overflow-visible"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: icon.body }}
            />
            <span className="text-sm text-muted-foreground">{icon.n}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
