"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import type { Engine3d } from "@/lib/icon-3d/engine";
import { img3dPath, type Icon3d, type Style3d } from "@/lib/icons-3d";
import { Button } from "@/components/ui/button";
import { UiIcon } from "@/components/UiIcon";

export type Viewer3d = {
  /** Ảnh PNG đúng góc đang xem; null khi chưa xoay (dùng ảnh dựng sẵn). */
  shoot: (size: number) => Promise<Blob> | null;
};

const TILT = 0.6;
type State = "image" | "loading" | "live" | "error";

/**
 * Ảnh dựng sẵn, bấm Rotate mới tải bộ dựng 3D (khoảng 340 KB) và thay bằng khung xoay được.
 * Kéo bằng chuột, ngón tay (kéo ngang; kéo dọc trên cảm ứng vẫn cuộn trang) hoặc phím mũi tên. Chỉ vẽ lại khi góc đổi.
 */
export function Icon3dViewer({ icon, style, front = false, ref }: { icon: Icon3d; style: Style3d; front?: boolean; ref: React.Ref<Viewer3d> }) {
  const [state, setState] = useState<State>("image");
  const [turned, setTurned] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Engine3d | null>(null);
  const view = useRef({ yaw: 0, tilt: 0, zoom: 0, frame: 0 });
  const live = state === "live";
  const on = live || state === "loading";

  const draw = () => {
    const v = view.current;
    v.frame = 0;
    const e = engine.current;
    if (!e) return;
    // Lần kéo đầu, vật thu nhỏ dần tới cỡ an toàn để xoay hướng nào cũng không vượt khung; bấm Reset thì trở lại.
    const goal = v.yaw || v.tilt ? 1 : 0;
    v.zoom = matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(goal - v.zoom) < 0.02 ? goal : v.zoom + (goal - v.zoom) * 0.2;
    e.turn(v.yaw, v.tilt);
    e.ease(v.zoom);
    e.render();
    if (v.zoom !== goal) v.frame = requestAnimationFrame(draw);
  };
  const turn = (yaw: number, tilt: number) => {
    const v = view.current;
    v.yaw = yaw;
    v.tilt = Math.min(TILT, Math.max(-TILT, tilt));
    setTurned(!!(v.yaw || v.tilt));
    v.frame ||= requestAnimationFrame(draw);
  };

  useEffect(() => {
    if (!on) return;
    let stop = false;
    const v = view.current;
    // Chờ khung hình kế tiếp để chữ "Loading" kịp hiện: dựng một vật mất vài trăm ms và chặn luồng chính.
    const start = async () => {
      try {
        const { createEngine } = await import("@/lib/icon-3d/engine");
        await new Promise((r) => requestAnimationFrame(() => setTimeout(r)));
        if (stop || !canvas.current) return;
        engine.current ??= createEngine(canvas.current, { fine: 0.7 });
        engine.current.size(Math.round(canvas.current.clientWidth * Math.min(2, window.devicePixelRatio || 1)));
        engine.current.load(icon.id, style === "armor" ? "arm" : "clay", front);
        Object.assign(v, { yaw: 0, tilt: 0, zoom: 0 });
        engine.current.render();
        setTurned(false);
        setState("live");
      } catch {
        if (!stop) setState("error");
      }
    };
    start();
    return () => {
      stop = true;
      cancelAnimationFrame(v.frame);
      v.frame = 0;
    };
  }, [on, icon.id, style, front]);

  useEffect(
    () => () => {
      engine.current?.dispose();
      engine.current = null;
    },
    [],
  );

  useImperativeHandle(ref, () => ({ shoot: (size) => (live && turned && engine.current ? engine.current.shoot(size) : null) }), [live, turned]);

  const drag = useRef<{ x: number; y: number; yaw: number; tilt: number } | null>(null);
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div
        role="group"
        aria-label={live ? `3D view of ${icon.n}. Drag or use the arrow keys to rotate.` : undefined}
        tabIndex={live ? 0 : undefined}
        className="relative aspect-square w-full max-w-72 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onKeyDown={(e) => {
          const step = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.15], ArrowDown: [0, 0.15] }[e.key];
          if (!live || !step) return;
          e.preventDefault();
          turn(view.current.yaw + step[0], view.current.tilt + step[1]);
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img3dPath(icon.n, style, false, front)} alt={`${icon.n} 3D icon`} width={288} height={288} className={live ? "invisible size-full" : "size-full"} />
        {on && (
          <canvas
            ref={canvas}
            aria-hidden="true"
            className={`absolute inset-0 size-full touch-pan-y ${live ? "cursor-grab active:cursor-grabbing" : "opacity-0"}`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { x: e.clientX, y: e.clientY, yaw: view.current.yaw, tilt: view.current.tilt };
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (d) turn(d.yaw + (e.clientX - d.x) / 90, d.tilt + (e.clientY - d.y) / 140);
            }}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
          />
        )}
      </div>
      <div className="flex h-9 items-center text-sm text-muted-foreground" aria-live="polite">
        {!on ? (
          <Button variant="outline" onClick={() => setState("loading")}>
            <UiIcon name="rotate" data-icon="inline-start" />
            {state === "error" ? "Try again" : "Rotate in 3D"}
          </Button>
        ) : !live ? (
          "Loading 3D…"
        ) : turned ? (
          <Button variant="outline" onClick={() => turn(0, 0)}>
            <UiIcon name="reset" data-icon="inline-start" />
            Reset angle
          </Button>
        ) : (
          "Drag to rotate"
        )}
      </div>
      {state === "error" && <p className="text-center text-sm text-muted-foreground">3D could not start in this browser. You can still download the image.</p>}
    </div>
  );
}
