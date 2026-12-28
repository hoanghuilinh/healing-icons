import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import count25d from "@/generated/icons-2-5d-total.json";
import count3d from "@/generated/icons-3d-total.json";
import { CONTAINER, TOTAL_ICONS } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { UiIcon } from "@/components/UiIcon";
import { CopyBlock } from "@/components/CopyBlock";

export const metadata: Metadata = {
  title: "AI skill",
  description: "Teach Claude and other AI coding agents to use Healing Icons: find an icon, fetch its SVG and inline it with currentColor.",
  alternates: { canonical: "/skill/" },
};

const SITE = "https://healing-icons.vercel.app";
const total = TOTAL_ICONS.toLocaleString("en-US");

const PROMPT = `Install the Healing Icons skill: download ${SITE}/skill/healing-icons.zip and unzip it into ~/.claude/skills/ so the file ends up at ~/.claude/skills/healing-icons/SKILL.md. From now on, use Healing Icons for every icon in my projects.`;
const SHELL = `mkdir -p ~/.claude/skills
curl -L ${SITE}/skill/healing-icons.zip -o /tmp/healing-icons.zip
unzip -o /tmp/healing-icons.zip -d ~/.claude/skills`;
const EXAMPLE = "Build a settings page with a sidebar: Profile, Notifications, Security and Billing. Use Healing Icons in the outline style.";
const ENDPOINTS = [
  { url: `${SITE}/icons.json`, text: "The catalog: every icon with its category, styles and tags." },
  { url: `${SITE}/svg/<style>/<name>.svg`, text: "One icon as a ready SVG, for example /svg/outline/heart.svg." },
  { url: `${SITE}/svg-animated/<style>/<name>.svg`, text: "The same icon, animated with CSS (loops, no JavaScript), for example /svg-animated/outline/bell.svg." },
  { url: `${SITE}/lottie/<style>/<name>.json`, text: "The same motion as Lottie JSON (72 px, 60 fps, loops, black) for native apps and After Effects." },
  { url: `${SITE}/icons-2-5d.json`, text: "The 2.5D catalog. Files are at /svg-2-5d/<name>.svg." },
  { url: `${SITE}/icons-3d.json`, text: "The 3D catalog. Files are at /img-3d/<clay or armor>/<name>.webp, with 256 px thumbnails in /256/." },
  { url: `${SITE}/skill/SKILL.md`, text: "The skill itself, as plain text." },
];

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border pt-8 sm:grid-cols-[10rem_minmax(0,1fr)]">
      <p className="text-sm text-muted-foreground tabular-nums">Step {n}</p>
      <div className="min-w-0 space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function SkillPage() {
  return (
    <main className={cn(CONTAINER, "max-w-3xl space-y-12 py-10")}>
      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">AI skill</h1>
        <p className="text-lg text-muted-foreground">
          A skill file that teaches Claude and other coding agents to pick icons from the {total} Healing Icons, fetch the SVG and use it the right way:
          inline, <code className="font-mono text-base text-foreground">currentColor</code>, sized on the 18px grid, with accessible labels.
          It also covers the {count25d.total} icons in 2.5D and {count3d.total} in 3D for illustrations.
        </p>
      </header>

      <Step n={1} title="Install">
        <p className="text-muted-foreground">Paste this into Claude Code (or any agent that reads skills) and let it do the work:</p>
        <CopyBlock label="Prompt" code={PROMPT} />
        <p className="text-muted-foreground">Or run it yourself in a terminal:</p>
        <CopyBlock label="Shell" code={SHELL} />
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline">
            <a href="/skill/healing-icons.zip" download>
              <UiIcon name="download" />
              Download ZIP
            </a>
          </Button>
          <Button asChild variant="ghost">
            <a href="/skill/SKILL.md">View SKILL.md</a>
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">On claude.ai, upload the same ZIP in your settings under Skills.</p>
      </Step>

      <Step n={2} title="Ask as usual">
        <p className="text-muted-foreground">No special words needed. When a task calls for icons, the agent looks them up in the catalog and inlines the SVG.</p>
        <CopyBlock label="Example" code={EXAMPLE} />
      </Step>

      <Step n={3} title="What the agent uses">
        <p className="text-muted-foreground">Plain, stable URLs. You can use them directly too.</p>
        <dl className="divide-y divide-border rounded-2xl border border-border">
          {ENDPOINTS.map((e) => (
            <div key={e.url} className="space-y-1 p-4">
              <dt className="font-mono text-xs break-all">{e.url}</dt>
              <dd className="text-sm text-muted-foreground">{e.text}</dd>
            </div>
          ))}
        </dl>
        <p className="text-muted-foreground">
          Icons and the skill are MIT licensed. See the{" "}
          <Link href="/docs/" className="text-foreground underline underline-offset-4">
            Docs
          </Link>{" "}
          for styles, sizes and color.
        </p>
      </Step>
    </main>
  );
}
