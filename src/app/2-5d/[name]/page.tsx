import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import { CONTAINER } from "@/lib/site";
import { ICONS_25D, getIcon25d } from "@/lib/icons-25d";
import { Icon25dDetail } from "@/components/Icon25dDetail";
import { UiIcon } from "@/components/UiIcon";

export const dynamicParams = false;

export function generateStaticParams() {
  return ICONS_25D.map((i) => ({ name: i.n }));
}

export async function generateMetadata({ params }: PageProps<"/2-5d/[name]">): Promise<Metadata> {
  const icon = getIcon25d((await params).name);
  if (!icon) return {};
  const title = `${icon.n} 2.5D icon`;
  const image = "/og/site/2-5d.png";
  return {
    title,
    description: `${icon.n} icon in full color 2.5D. Free SVG, PNG and React code. Keywords: ${icon.t.slice(0, 8).join(", ")}.`,
    openGraph: { siteName: "Healing Icons", title, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function Icon25dPage({ params }: PageProps<"/2-5d/[name]">) {
  const icon = getIcon25d((await params).name);
  if (!icon) notFound();
  return (
    <main className={cn(CONTAINER, "space-y-6 py-6")}>
      <Link href="/2-5d/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <UiIcon name="chevron-left" className="size-3.5" />
        All 2.5D icons
      </Link>
      <div className="overflow-hidden rounded-3xl border border-border">
        <Icon25dDetail icon={icon} titleAs="h1" showPageLink={false} />
      </div>
    </main>
  );
}
