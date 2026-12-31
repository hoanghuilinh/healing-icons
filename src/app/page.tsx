import Link from "next/link";
import { cn } from "@/lib/utils";
import { CATEGORY_COUNT, CONTAINER, TOTAL_ICONS } from "@/lib/site";
import { VIEW_BOX } from "@/lib/icon-types";
import { getIcon, getRecentlyAdded } from "@/lib/icons.server";
import { TOTAL_25D } from "@/lib/icons-25d";
import { TOTAL_3D, img3dPath, type Style3d } from "@/lib/icons-3d";
import { svg25dPath } from "@/lib/icons-25d-path";
import { HomeMotion } from "@/components/HomeMotion";
import { buildSvg, svgToJsx } from "@/lib/svg-tools";
import { Button } from "@/components/ui/button";
import { UiIcon } from "@/components/UiIcon";
import { HeroGrid } from "@/components/HeroGrid";
import { CodeTabs } from "@/components/CodeTabs";
import type { UiIconName } from "@/generated/ui-icons";

const SAMPLE = [
  "folder", "envelope", "calendar", "lock", "gear",
  "trash", "bell", "camera", "bookmark", "clock",
  "book", "compass", "download", "upload", "gift",
  "box", "heart", "star", "key", "mobile",
];

const SHOW_3D: [string, Style3d][] = [
  ["heart", "clay"],
  ["rocket", "armor"],
  ["whale", "clay"],
  ["camera", "armor"],
  ["gift-box", "clay"],
  ["kitten", "armor"],
];
const SHOW_25D = ["rocket", "camera", "backpack", "orange-turntable", "armchair", "campfire", "robot", "electric-guitar", "house", "shield-check", "alarm-clock", "sun-cloud"];

const FEATURES: { icon: UiIconName; title: string; text: string }[] = [
  { icon: "layers", title: "Four styles", text: "Outline, Outline Duo, Fill and Fill Duo share the same names, so switching style is one word." },
  { icon: "palette", title: "Recolor with CSS", text: "Icons use currentColor. Duo styles add a second tone you can set with one CSS variable." },
  { icon: "shapes", title: "One consistent grid", text: "Built on a 24px grid with a 2px stroke and rounded joins, so icons sit well together." },
  { icon: "sparkle", title: "Free for everything", text: "MIT licensed. Use the icons in personal and commercial work, no attribution required." },
];

export default function HomePage() {
  const sample = SAMPLE.map((n) => getIcon(n)).filter((i) => i !== null).map(({ b: _b, ...meta }) => (void _b, meta));
  const recent = getRecentlyAdded();
  // Mục "In motion": 6 icon có keyframe riêng (lò xo), cùng có ở /motion/
  const moving = ["bell", "heart", "rocket", "wifi", "gift", "sliders"]
    .map((n) => getIcon(n))
    .filter((i) => i !== null)
    .map((i) => ({ n: i.n, body: i.b["outline-duo"] ?? i.b.outline! }));
  const star = getIcon("star")!;
  const starSvg = buildSvg(star.b.outline!, { size: 24 });
  const snippets = [
    { id: "svg", label: "SVG", code: starSvg },
    { id: "react", label: "React", code: svgToJsx("star", star.b.outline!, { size: 24 }) },
    {
      id: "css",
      label: "CSS color",
      code: `/* Icons follow the text color */\n.icon { color: #059669; }\n\n/* Duo styles: tint the second layer */\n.icon { --hi-c2: #34D399; }`,
    },
  ];

  return (
    <main>
      <section className={cn(CONTAINER, "grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24")}>
        <div className="space-y-7">
          <div className="flex flex-wrap gap-2 text-xs">
            <Link href="/icons/" className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 hover:bg-muted">
              <UiIcon name="sparkle-fill" className="size-3.5 text-brand" />
              <span className="font-medium tabular-nums">{TOTAL_ICONS.toLocaleString("en-US")} icons</span>
              <span className="h-3 w-px bg-border" />
              <span className="text-muted-foreground">4 styles</span>
              <UiIcon name="chevron-right" className="size-3 text-muted-foreground" />
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5">
              <span className="font-medium">MIT</span>
              <span className="h-3 w-px bg-border" />
              <span className="text-muted-foreground">Free</span>
            </span>
          </div>
          <h1 className="text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
            Calm icons for every interface
          </h1>
          <p className="max-w-xl text-lg text-pretty text-muted-foreground">
            An open source icon library drawn by hand on one grid. Search, recolor and copy any icon as SVG or React in a click.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-11 px-5">
              <Link href="/icons/">
                Browse icons
                <UiIcon name="chevron-right" data-icon="inline-end" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-11 px-5">
              <Link href="/docs/">Documentation</Link>
            </Button>
          </div>
          <CodeTabs snippets={snippets} />
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground tabular-nums">{TOTAL_ICONS.toLocaleString("en-US")}</span> icons ·{" "}
            <span className="font-medium text-foreground">{CATEGORY_COUNT}</span> categories ·{" "}
            <span className="font-medium text-foreground">4</span> styles
          </p>
        </div>
        <HeroGrid icons={sample} />
      </section>

      {recent.length > 0 && (
        <section className={cn(CONTAINER, "py-12")}>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-2xl font-semibold tracking-tight">Recently added</h2>
              <p className="text-sm text-muted-foreground">
                New icons from {new Date(recent[0].date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/icons/">
                All icons
                <UiIcon name="chevron-right" data-icon="inline-end" />
              </Link>
            </Button>
          </div>
          <ul className="grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-12">
            {recent.map(({ icon }) => {
              const body = icon.b["outline-duo"] ?? icon.b.outline ?? Object.values(icon.b)[0]!;
              return (
                <li key={icon.n}>
                  <Link
                    href={`/icons/${icon.n}/`}
                    title={icon.n}
                    className="flex aspect-square items-center justify-center rounded-2xl bg-muted/60 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <svg viewBox={VIEW_BOX} width={28} height={28} aria-hidden="true" dangerouslySetInnerHTML={{ __html: body }} />
                    <span className="sr-only">{icon.n}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className={cn(CONTAINER, "py-12")}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight">2.5D, in full color</h2>
            <p className="text-sm text-muted-foreground">{TOTAL_25D} icons with depth and shading, ready as SVG or PNG.</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/2-5d/">
              2.5D icons
              <UiIcon name="chevron-right" data-icon="inline-end" />
            </Link>
          </Button>
        </div>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {SHOW_25D.map((n) => (
            <li key={n}>
              <Link
                href={`/2-5d/${n}/`}
                title={n}
                className="tile-25d flex aspect-square items-center justify-center rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={svg25dPath(n)} alt="" width={80} height={80} loading="lazy" className="size-16 lg:size-20" />
                <span className="sr-only">{n}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={cn(CONTAINER, "py-12")}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight">3D, ready to rotate</h2>
            <p className="text-sm text-muted-foreground">{TOTAL_3D} characters in Clay and Armor. Turn them around, then save the angle you like as a PNG.</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/3d/">
              3D icons
              <UiIcon name="chevron-right" data-icon="inline-end" />
            </Link>
          </Button>
        </div>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {SHOW_3D.map(([n, style]) => (
            <li key={n}>
              <Link
                href={`/3d/${n}/`}
                title={n}
                className="tile-25d flex aspect-square items-center justify-center rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img3dPath(n, style, true)} alt="" width={128} height={128} loading="lazy" className="size-20 lg:size-28" />
                <span className="sr-only">{n}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={cn(CONTAINER, "py-12")}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight">In motion</h2>
            <p className="text-sm text-muted-foreground">
              Each part moves on its own and settles with a spring.{" "}
              <span className="hidden pointer-fine:inline">Hover an icon to play it again.</span>
              <span className="pointer-fine:hidden">Tap an icon to open it.</span>
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/motion/">
              Animated icons
              <UiIcon name="chevron-right" data-icon="inline-end" />
            </Link>
          </Button>
        </div>
        <HomeMotion icons={moving} />
      </section>

      <section className={cn(CONTAINER, "py-12")}>
        <h2 className="mb-8 text-2xl font-semibold tracking-tight">Made to fit together</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="space-y-3 rounded-3xl bg-muted/60 p-6">
              <div className="flex size-10 items-center justify-center rounded-xl bg-background">
                <UiIcon name={f.icon} className="size-5" />
              </div>
              <h3 className="font-medium">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={cn(CONTAINER, "py-12")}>
        <div className="flex flex-col items-start gap-5 rounded-3xl border border-border p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">Find the icon you need</h2>
            <p className="text-muted-foreground">Search by name or meaning across {CATEGORY_COUNT} categories.</p>
          </div>
          <Button asChild size="lg" className="h-11 px-5">
            <Link href="/icons/">
              <UiIcon name="search" data-icon="inline-start" />
              Search icons
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
