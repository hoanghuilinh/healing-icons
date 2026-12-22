"use client";

import { usePathname } from "next/navigation";

/** Ẩn footer ở trang duyệt icon (/icons/, /icons/category/*, /2-5d/): lưới dài, cuộn tới cuối không nên gặp footer. */
export function FooterGate({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const browsing = path === "/icons" || path === "/icons/" || path.startsWith("/icons/category/") || path === "/2-5d" || path === "/2-5d/";
  return browsing ? null : children;
}
