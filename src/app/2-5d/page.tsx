import type { Metadata } from "next";
import { Suspense } from "react";
import { cn } from "@/lib/utils";
import { CONTAINER } from "@/lib/site";
import { TOTAL_25D } from "@/lib/icons-25d";
import { Icon25dBrowser } from "@/components/Icon25dBrowser";

const image = "/og/site/2-5d.png";
export const metadata: Metadata = {
  title: "2.5D icons",
  description: `Browse ${TOTAL_25D} full color 2.5D icons. Copy SVG or React code, or download SVG and PNG up to 1024px.`,
  openGraph: { siteName: "Healing Icons", title: "2.5D icons", images: [{ url: image, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: [image] },
};

export default function Icons25dPage() {
  return (
    <main className={cn(CONTAINER, "py-6")}>
      <h1 className="sr-only">2.5D icons</h1>
      <Suspense>
        <Icon25dBrowser />
      </Suspense>
    </main>
  );
}
