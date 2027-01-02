import { spec } from "./_td.mjs";
import goc from "../ky/folder-plus.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuBia, hinhBia, haMieng } from "./_bia.mjs";
const DUR = 960, HAI = thieuBia(12.1253, 12.3894);
const cong = { o: "19.6667 19.6667", deu: 90, r: "120S -18, 145L -18, 330S 97, 470G 90", tx: "120S 1.2, 145L 1.2, 250G -.3, 420G 1, 640G 0, 700O .6, 830G 0", ty: "120S 1.4, 145L 1.4, 250G -.9, 420G 1.6, 650G 0, 710O 1.2, 850G 0" };
const than = { o: "12 12", tx: "212L 0, 410O -1.8, 460S -1.8, 640G 0", ty: "212L 0, 410O -4.5, 460S -4.5, 640F 0, 715O .9, 850G 0", r: "212L 0, 410O -11, 450S -11, 640F 0, 725O 2, 860G 0" };
const M = dua(DUR, cong), d4 = [[16.3333, 19.6667], [23, 19.6667], [19.6667, 16.3333], [19.6667, 23]];
export default {
  y: "Dấu cộng lùi ra ngoài góc rồi xoay bật một phần tư vòng, tâng bổng cả thư mục lên không, nắp há ra, rồi thư mục rơi phịch xuống, nắp đóng phập và dấu cộng bị dúi theo một nhịp",
  spec: spec(DUR, {
    than, cong: { ...cong, s: "120S .92, 145L .92, 250G 1.14, 420G 1" }, truoc: { o: "12 21.3333", up: "than" },
    ...haMieng(DUR, "225L 0, 430O 2.4, 480L 2.4, 645F 0, 720O -.3, 830G 0"),
    ...moc(DUR, HAI, than, null, (t) => { const q = d4.map((p) => M(t, p)); return [[q[0], q[1]], [q[2], q[3]]]; }, { ho: 3.8, v: 2 }),
  }, { tron: true }),
  ve: hinhBia(goc.ve, HAI, 12.1253),
};
