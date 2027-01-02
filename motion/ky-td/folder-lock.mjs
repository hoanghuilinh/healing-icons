import { spec } from "./_td.mjs";
import goc from "../ky/folder-lock.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuBia, hinhBia, haMieng } from "./_bia.mjs";
const DUR = 1000, HAI = thieuBia(11.3827, 11);
const khoa = { o: "19 24", tx: "150L 0, 330O 1, 440L 1, 590F -.3, 680O .9, 850G 0", sy: "110O .88, 250O 1.04, 330G 1, 590L 1, 660O .84, 810G 1", r: "150L 0, 330O 5, 440L 5, 590F 0" };
const cang = { o: "21 18.3333", up: "khoa", r: "145L 0, 320O 40, 440S 37, 590F 0" };
const than = { o: "12 21.3333", tx: "135L 0, 310O -2.7, 445S -3.3, 590F 0, 680O 1.1, 850G 0", r: "135L 0, 310O -5.8, 445S -7, 590F 0, 690O 2.5, 860G 0" };
const MC = dua(DUR, cang, khoa), MK = dua(DUR, khoa);
const C = [[17, 18.3333], [17, 16.3333], [17.6, 14.9], [19, 14.3333], [20.4, 14.9], [21, 16.3333]], K = [[15.2, 22.6], [15, 21.6667], [15, 19.6667], [16.3333, 18.3333], [21.6667, 18.3333]];
const noi = (P) => P.slice(1).map((p, i) => [P[i], p]);
export default {
  y: "Càng khoá bật mở toang, thư mục được thả trôi ngả hẳn sang trái ra ngoài khung, nắp há ra, rồi càng sập xuống giật phắt thư mục về, nắp đóng phập, cả hai dúi sang phải và khoá nén chặt",
  spec: spec(DUR, {
    than, khoa, cang, truoc: { o: "12 21.3333", up: "than" },
    ...haMieng(DUR, "180L 0, 320O 2.5, 450S 3, 592F 0, 660O -.3, 780G 0"),
    ...moc(DUR, HAI, than, null, (t) => [...noi(C.map((p) => MC(t, p))), ...noi(K.map((p) => MK(t, p)))], { ho: 3.5, v: 2 }),
  }, { tron: true }),
  ve: hinhBia(goc.ve, HAI, 11.3827),
};
