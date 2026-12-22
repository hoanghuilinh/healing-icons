import type { Metadata } from "next";
import { Suspense } from "react";
import { cn } from "@/lib/utils";
import { CONTAINER } from "@/lib/site";
import { TOTAL_3D } from "@/lib/icons-3d";
import { Icon3dBrowser } from "@/components/Icon3dBrowser";

const image = "/og/site/3d.png";
export const metadata: Metadata = {
  title: "3D icons",
  description: `Browse ${TOTAL_3D} 3D icons in Clay and Armor styles. Rotate any icon and download a transparent PNG up to 1024px.`,
  openGraph: { siteName: "Healing Icons", title: "3D icons", images: [{ url: image, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: [image] },
};

export default function Icons3dPage() {
  return (
    <main className={cn(CONTAINER, "py-6")}>
      <h1 className="sr-only">3D icons</h1>
      <Suspense>
        <Icon3dBrowser />
      </Suspense>
    </main>
  );
}
