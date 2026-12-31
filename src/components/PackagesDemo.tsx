"use client";

import { useEffect, useState } from "react";
import { VIEW_BOX } from "@/lib/icon-types";
import { createIcon, type HealingIcon, type IconAnimation } from "@/lib/icon-component";
import { loadKeyframes } from "@/lib/motion-keyframes";
import { Button } from "@/components/ui/button";
import { UiIcon } from "@/components/UiIcon";

// Demo trong Docs (mục npm packages): 4 kiểu animate chạy bằng đúng createIcon của gói @healing-icons/react.
export type DemoIcon = { name: string; mode: Exclude<IconAnimation, "none">; body: string };

const HINT: Record<DemoIcon["mode"], { en: string; vi: string }> = {
  hover: { en: "Hover it", vi: "Rê chuột vào" },
  click: { en: "Click it", vi: "Bấm vào" },
  mount: { en: "Plays once on mount", vi: "Chạy một lượt khi hiện" },
  loop: { en: "Repeats", vi: "Lặp lại" },
};

export function PackagesDemo({ icons, lang }: { icons: DemoIcon[]; lang: "en" | "vi" }) {
  const [comps, setComps] = useState<Record<string, HealingIcon> | null>(null);
  const [mountKey, setMountKey] = useState(0);
  useEffect(() => {
    void loadKeyframes().then((specs) => {
      const out: Record<string, HealingIcon> = {};
      for (const i of icons) {
        const spec = specs[i.name];
        if (spec) out[i.name] = createIcon(i.name, i.body, spec, i.name);
      }
      setComps(out);
    });
  }, [icons]);
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {icons.map((i) => {
        const Icon = comps?.[i.name];
        return (
          <li key={i.name} className="relative flex flex-col items-center gap-3 rounded-2xl bg-muted/60 px-3 pt-6 pb-4 text-center">
            <div className="flex size-12 items-center justify-center">
              {Icon ? (
                <Icon
                  key={i.mode === "mount" ? mountKey : undefined}
                  size={40}
                  animate={i.mode}
                  title={i.name}
                  className={i.mode === "click" || i.mode === "hover" ? "cursor-pointer" : undefined}
                />
              ) : (
                <svg viewBox={VIEW_BOX} width={40} height={40} aria-hidden dangerouslySetInnerHTML={{ __html: i.body }} />
              )}
            </div>
            <code className="font-mono text-xs text-foreground">animate=&quot;{i.mode}&quot;</code>
            <span className="text-xs text-muted-foreground">{HINT[i.mode][lang]}</span>
            {i.mode === "mount" && (
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={lang === "vi" ? "Chạy lại" : "Replay animation"}
                className="absolute top-2 right-2"
                onClick={() => setMountKey((k) => k + 1)}
              >
                <UiIcon name="play" />
              </Button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
