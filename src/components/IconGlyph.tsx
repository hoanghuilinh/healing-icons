"use client";

import { useIconBody } from "@/lib/icon-data";
import { VIEW_BOX, type StyleId } from "@/lib/icon-types";
import { cn } from "@/lib/utils";

/** Vẽ một icon của thư viện (tự tải dữ liệu danh mục khi cần). Màu theo `color` của phần tử cha. */
export function IconGlyph({
  name,
  category,
  style,
  size = 24,
  className,
}: {
  name: string;
  category: string;
  style: StyleId;
  size?: number;
  className?: string;
}) {
  const body = useIconBody(style, category, name);
  if (body === undefined) {
    return <span aria-hidden="true" className={cn("block animate-pulse rounded-md bg-foreground/10", className)} style={{ width: size, height: size }} />;
  }
  return (
    <svg
      viewBox={VIEW_BOX}
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}
