import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CONTAINER } from "@/lib/site";
import { VIEW_BOX } from "@/lib/icon-types";
import { getChangelog, getIcon } from "@/lib/icons.server";
import { CodeCopy } from "@/components/CodeCopy";

export const metadata: Metadata = {
  title: "Changelog",
  description: "New, redrawn, animated and removed icons in each Healing Icons update.",
};

const MAX_TILES = 48;
const dateLabel = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

function IconTiles({ names }: { names: string[] }) {
  const icons = names.map((n) => getIcon(n)).filter((i) => i !== null);
  return (
    <ul className="grid grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-12">
      {icons.slice(0, MAX_TILES).map((icon) => (
        <li key={icon.n}>
          <Link
            href={`/icons/${icon.n}/`}
            title={icon.n}
            className="flex aspect-square items-center justify-center rounded-xl bg-muted/60 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg viewBox={VIEW_BOX} width={22} height={22} aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon.b.outline ?? Object.values(icon.b)[0]! }} />
            <span className="sr-only">{icon.n}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function ChangelogPage() {
  const log = getChangelog();
  return (
    <main className={cn(CONTAINER, "max-w-3xl space-y-12 py-10")}>
      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Changelog</h1>
        <p className="text-lg text-muted-foreground">New, redrawn, animated and removed icons in each update.</p>
      </header>
      <ol className="space-y-10">
        {log.map((e) => (
          <li key={`${e.date}-${e.title}`} className="grid gap-4 border-t border-border pt-8 sm:grid-cols-[10rem_minmax(0,1fr)]">
            <time dateTime={e.date} className="text-sm text-muted-foreground tabular-nums">
              {dateLabel(e.date)}
            </time>
            <div className="min-w-0 space-y-4">
              <div className="space-y-1">
                <h2 className="text-xl font-semibold tracking-tight">{e.title}</h2>
                <p className="text-muted-foreground">{e.summary}</p>
              </div>
              {e.install && <CodeCopy code={e.install} />}
              {e.links && e.links.length > 0 && (
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {e.links.map((l) => (
                    <li key={l.href}>
                      {l.href.startsWith("/") ? (
                        <Link href={l.href} className="underline underline-offset-4 hover:text-muted-foreground">
                          {l.label}
                        </Link>
                      ) : (
                        <a href={l.href} className="underline underline-offset-4 hover:text-muted-foreground">
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              {e.added.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-sm font-medium">New icons ({e.added.length})</h3>
                  <IconTiles names={e.added} />
                  {e.added.length > MAX_TILES && <p className="text-sm text-muted-foreground">And {e.added.length - MAX_TILES} more.</p>}
                </section>
              )}
              {e.redrawn.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-sm font-medium">Redrawn ({e.redrawn.length})</h3>
                  <IconTiles names={e.redrawn} />
                  {e.redrawn.length > MAX_TILES && <p className="text-sm text-muted-foreground">And {e.redrawn.length - MAX_TILES} more.</p>}
                </section>
              )}
              {e.animated && e.animated.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-sm font-medium">
                    Animated ({e.animated.length}),{" "}
                    <Link href="/motion/" className="font-normal text-muted-foreground underline underline-offset-4 hover:text-foreground">
                      see them in motion
                    </Link>
                  </h3>
                  <IconTiles names={e.animated} />
                  {e.animated.length > MAX_TILES && <p className="text-sm text-muted-foreground">And {e.animated.length - MAX_TILES} more.</p>}
                </section>
              )}
              {e.removed.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-sm font-medium">Removed ({e.removed.length})</h3>
                  <p className="font-mono text-sm text-muted-foreground">{e.removed.join(", ")}</p>
                </section>
              )}
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
