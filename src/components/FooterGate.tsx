"use client";

import { usePathname } from "next/navigation";

/** Ẩn footer ở trang duyệt icon (/icons/, /icons/category/*, /2-5d/, /3d/): lưới dài, cuộn tới cuối không nên gặp footer. */
export function FooterGate({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const browsing = path === "/icons" || path === "/icons/" || path.startsWith("/icons/category/") || /^\/(2-5d|3d)\/?$/.test(path);
  return browsing ? null : children;
}
