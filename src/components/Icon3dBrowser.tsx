"use client";

import { useMemo } from "react";
import { CATEGORIES_3D, ICONS_3D, STYLES_3D, TOTAL_3D, copyPng, img3dPath, isStyle3d, loadImage3d, toPng, type Icon3d, type Style3d } from "@/lib/icons-3d";
import { useStoredState } from "@/lib/stored-state";
import { ColorIconBrowser, type ColorSet } from "@/components/ColorIconBrowser";
import { Icon3dDetail } from "@/components/Icon3dDetail";
import { SegmentedControl } from "@/components/SegmentedControl";

export function Icon3dBrowser() {
  const [style, setStyle] = useStoredState<Style3d>("hi:3d-style", "clay", isStyle3d);
  const set = useMemo<ColorSet<Icon3d>>(
    () => ({
      type: "3d",
      label: "3D",
      base: "/3d/",
      icons: ICONS_3D,
      categories: CATEGORIES_3D,
      summary: `${TOTAL_3D} icons in ${STYLES_3D.length} styles, open one to rotate it`,
      sizeKey: "hi:3d-size",
      defaultSize: 72,
      src: (n) => img3dPath(n, style, true),
      file: async (n) => [`${n}.png`, new Uint8Array(await (await toPng(await loadImage3d(n, style), 512)).arrayBuffer())],
      zipName: `healing-icons-3d-${style}.zip`,
      copyWhat: "PNG",
      copy: (n) => copyPng(loadImage3d(n, style).then((b) => toPng(b, 512))),
      style: `3d-${style}`,
    }),
    [style],
  );
  return (
    <ColorIconBrowser
      set={set}
      controls={<SegmentedControl ariaLabel="Style" value={style} onValue={setStyle} items={STYLES_3D} />}
      detail={(icon, onPick) => <Icon3dDetail icon={icon} onPickRelated={onPick} />}
    />
  );
}
