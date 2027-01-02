import { spec } from "./_td.mjs";
import goc from "../ky/house-lock.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuGiay } from "./_giay.mjs";
import { hinhNha } from "./_nha.mjs";
const DUR = 1040, HAI = thieuGiay(10.5009, 11);
const khoa = { o: "19 24", sy: "110S .86, 250O 1.05, 350S 1, 600L 1, 665O .84, 820G 1" };
const cang = { o: "21 18.3333", up: "khoa", r: "115L 0, 265O 42, 485S 36, 590F 0" };
// Nhà nhẹ bổng như bóng bay: lên cao, đung đưa; càng bắt đầu sập mới bị giật xuống.
const nha = { o: "12 22.6667", ty: "130L 0, 360O -4, 500S -4.7, 612F 0", r: "130L 0, 300S -8, 430S 3, 500S -3, 612F 0", tx: "130L 0, 300S -1.6, 430S -.4, 500S -1, 612F 0", sy: "607L 1, 665O .88, 780S 1.04, 900S 1" };
const MC = dua(DUR, cang, khoa), MK = dua(DUR, khoa);
const C = [[17, 18.3333], [17, 16.3333], [17.6, 14.9], [19, 14.3333], [20.4, 14.9], [21, 16.3333]], K = [[15.2, 22.6], [15, 21.6667], [15, 19.6667], [16.3333, 18.3333], [21.6667, 18.3333]];
const noi = (P) => P.slice(1).map((p, i) => [P[i], p]);
export default {
  y: "Càng khoá bật mở toang, ngôi nhà tuột ra bay bổng lên quá nóc khung, đung đưa như bóng bay đứt dây, rồi càng sập xuống giật phắt nhà rơi thẳng về nền đất, cả nhà lẫn khoá lún một nhịp",
  spec: spec(DUR, {
    nha, khoa, cang,
    ...moc(DUR, HAI, nha, null, (t) => [...noi(C.map((p) => MC(t, p))), ...noi(K.map((p) => MK(t, p)))], { ho: 3.6, v: 2 }),
  }, { tron: true }),
  ve: hinhNha(goc.ve, HAI, "5.7333", "6"),
};
