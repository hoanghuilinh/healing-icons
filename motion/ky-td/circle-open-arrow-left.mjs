import goc, { H } from "../ky/circle-open-arrow-left.mjs";
import { vongTen } from "../ky/circle-open-arrow-down-left.mjs";
import { spec } from "./_td.mjs";
const DUR = 1040;
export default {
  y: "Mũi tên bị rút hẳn ra ngoài khe, vòng nam châm rung bần bật mỗi lúc một mạnh, rồi chồm tới hút tuột cả tên vào, dính cái tách vào thành trong, cú va kéo cả hai văng sang trái, lắc lư, tên rứt ra về chỗ",
  spec: spec(DUR, vongTen(DUR, H, {
    tx: "40S .8, 85S -1, 130S 1.2, 175S -1.4, 220S 1.5, 262S -1.4, 335S 3.2, 375L 3, 470O -4.4, 500L -4.4, 640S 1.4, 740S -.6, 850S 0",
    mui: "220S -4.6, 275L -4.8, 378F 3.2, 430O 2.9, 540L 2.9, 690S -1.2, 880G 0", duoi: "220S -2.9, 275L -2.9, 335S -1.2, 405F 4.2, 455O 5.2, 550L 5.2, 730S -.9, 890G 0",
    g1: "110S 18, 375L 18, 445G 9, 550L 9, 610S 18, 690L 18, 800G 0", g2: "110S 36, 375L 36, 445G 9, 550L 9, 640S 30, 860G 24.44",
    cup: "275L 0, 350F 12, 405O -10, 540L -10, 670S 4, 830G 0", doc: "262L 1, 335S 1.06, 375L 1.04, 430O .96, 520S 1.03, 640G 1", be: "262L 1, 335S .96, 375L .97, 430O 1.03, 520S .98, 640G 1",
  }), { tron: true }),
  ve: goc.ve,
};
