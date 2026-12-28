"use client";

import { strToU8 } from "fflate";
import { CATEGORIES_25D, ICONS_25D, TOTAL_25D, loadSvg25d, type Icon25d } from "@/lib/icons-25d";
import { svg25dPath } from "@/lib/icons-25d-path";
import { copyText } from "@/lib/svg-tools";
import { ColorIconBrowser, type ColorSet } from "@/components/ColorIconBrowser";
import { Icon25dDetail } from "@/components/Icon25dDetail";

const SET: ColorSet<Icon25d> = {
  type: "2.5d",
  label: "2.5D",
  base: "/2-5d/",
  icons: ICONS_25D,
  categories: CATEGORIES_25D,
  summary: `${TOTAL_25D} icons in full color, SVG and PNG`,
  sizeKey: "hi:25d-size",
  defaultSize: 56,
  src: svg25dPath,
  file: async (n) => [`${n}.svg`, strToU8(await loadSvg25d(n))],
  zipName: "healing-icons-2-5d.zip",
  copyWhat: "SVG",
  copy: async (n) => copyText(await loadSvg25d(n)),
  style: "2.5d",
};

export const Icon25dBrowser = () => <ColorIconBrowser set={SET} detail={(icon, onPick) => <Icon25dDetail icon={icon} onPickRelated={onPick} />} />;
