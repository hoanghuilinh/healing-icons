import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CONTAINER } from "@/lib/site";
import { getIcon } from "@/lib/icons.server";
import { MotionShowcase } from "@/components/MotionShowcase";

export const metadata: Metadata = {
  title: "Animated icons",
  description: "Healing Icons in motion: every part of the icon moves on its own, with easing tuned for interfaces.",
  alternates: { canonical: "/motion/" },
};

// Tối đa 12 icon (hiệu năng trên điện thoại, docs/motion-rules.md). Đều có keyframe riêng, lò xo (motion/keyframes/springs.json).
const SHOWCASE = ["bell", "heart", "trash", "rocket", "circle-check", "wifi", "volume-up", "sliders", "refresh", "gift", "check-double", "sun"];

export default function MotionPage() {
  const icons = SHOWCASE.map((n) => getIcon(n)).filter((i) => i !== null).map((i) => ({ n: i.n, b: i.b }));
  return (
    <main className={cn(CONTAINER, "space-y-10 py-10")}>
      <header className="max-w-2xl space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Animated icons</h1>
        <p className="text-lg text-muted-foreground">
          Each part of an icon moves on its own: the bell swings from its hook, the lid of the trash can pops, the check mark redraws.{" "}
          <span className="hidden pointer-fine:inline">Hover an icon to play it again, or open it to copy the code.</span>
          <span className="pointer-fine:hidden">Tap an icon to play it again, or tap its name to copy the code.</span>
        </p>
        <p className="text-muted-foreground">
          Animation is in preview. In the{" "}
          <Link href="/icons/" className="text-foreground underline underline-offset-4">
            icon browser
          </Link>
          , turn on Animation in the toolbar to play any icon on hover.
        </p>
      </header>
      <MotionShowcase icons={icons} />
    </main>
  );
}
