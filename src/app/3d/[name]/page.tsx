import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import { CONTAINER } from "@/lib/site";
import { ICONS_3D, getIcon3d } from "@/lib/icons-3d";
import { Icon3dDetail } from "@/components/Icon3dDetail";
import { UiIcon } from "@/components/UiIcon";

export const dynamicParams = false;

export function generateStaticParams() {
  return ICONS_3D.map((i) => ({ name: i.n }));
}

export async function generateMetadata({ params }: PageProps<"/3d/[name]">): Promise<Metadata> {
  const icon = getIcon3d((await params).name);
  if (!icon) return {};
  const title = `${icon.n} 3D icon`;
  const image = "/og/site/3d.png";
  return {
    title,
    description: `${icon.n} icon in 3D, Clay and Armor styles. Rotate it and download a free transparent PNG. Keywords: ${icon.t.slice(0, 8).join(", ")}.`,
    openGraph: { siteName: "Healing Icons", title, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function Icon3dPage({ params }: PageProps<"/3d/[name]">) {
  const icon = getIcon3d((await params).name);
  if (!icon) notFound();
  return (
    <main className={cn(CONTAINER, "space-y-6 py-6")}>
      <Link href="/3d/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <UiIcon name="chevron-left" className="size-3.5" />
        All 3D icons
      </Link>
      <div className="overflow-hidden rounded-3xl border border-border">
        <Icon3dDetail icon={icon} titleAs="h1" showPageLink={false} />
      </div>
    </main>
  );
}
