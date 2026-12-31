import { spec } from "./_td.mjs";
import goc, { bao } from "../ky/newspaper.mjs";
export default {
  y: "Tờ báo nhún xuống gập mặt trước quanh nếp trái, rồi giũ mạnh một cái: cả tờ nhấc bổng ngả ra sau, mặt báo mở toang quá đà, tờ sau văng ngả ra, khung ảnh thả xuống mở ra, dòng chữ chạy vụt theo, rồi tờ báo rơi về phẳng phiu",
  spec: spec(1040, bao(1040, {
    root: { o: "12 21.3333", ty: "210S .9, 255L .9, 440O -2.6, 500L -2.6, 660F .3, 740O .7, 880G 0", r: "210S 4, 255L 4, 450O -9, 505L -9, 670F 1, 760O 2, 900G 0", sy: "640L 1, 735O .95, 880G 1" },
    mo: "210S .58, 255L .58, 440O 1.09, 490L 1.09, 670G .98, 820G 1, 1040L 1", len: "210S 2.6, 255L 2.6, 450O -2.6, 505L -2.6, 690G .7, 860G 0",
    anh: "50L 1, 190S 0, 375L 0, 525O 1.14, 570L 1.14, 740G .94, 890G 1", chu: "190S .55, 470L .55, 625O 0", gay: "210S 4, 270L 4, 460O -10, 520L -10, 720G 3, 900G 0",
  }), { tron: true }),
  ve: goc.ve,
};
