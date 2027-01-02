import { spec } from "./_td.mjs";
import goc from "../ky/file-download.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuGiay, phat, hinhGiay } from "./_giay.mjs";
const DUR = 1000, HAI = thieuGiay(12.3947, 12.8867);
const ten = { o: "19.6667 24", ty: "130O -1.1, 155L -1.1, 315F 3.5, 400O 2.5, 485F 3.5, 520L 3.5, 740S -.5, 870G 0", sy: "130O .9, 155L .9, 290G 1, 315L 1, 360O .88, 420G 1, 485L 1, 525O .94, 620G 1" };
// Mũi tên là quả nặng ở góc phải: tuột mất thì giấy nhẹ bên phải, bật ngửa trên góc dưới trái.
const than = { o: "5 22.6667", r: "215L 0, 430O -15, 480S -15.4, 675F 0, 755O -3, 840F 0" };
const M = dua(DUR, ten), q = [[16.3333, 19.6667], [19.6667, 23], [23, 19.6667], [19.6667, 16.3333]];
export default {
  y: "Mũi tên nhún lên rồi rơi tuột qua đáy như quả nặng đứt khỏi góc giấy, tờ giấy nhẹ hẳn bên phải nên bật ngửa trên góc dưới trái, góc gập phất hé, rồi giấy đổ phịch về nảy một cái và mũi tên trồi lên chỗ cũ",
  spec: spec(DUR, {
    than, ...phat(DUR, "240L 1, 420O .55, 560G 1.06, 675L 1.06, 760O .8, 900G 1"), ten,
    goc: { o: "12 12", ty: ten.ty },
    ...moc(DUR, HAI, than, null, (t) => { const [a, b, c, d] = q.map((p) => M(t, p)); return [[a, b], [b, c], [b, d]]; }, { ho: 3.9, v: 1.8 }),
  }, { tron: true }),
  ve: hinhGiay(goc.ve, HAI, (s) => s.replace('data-part="than" fill="#000" d="M14.2667', 'data-part="goc" fill="#000" d="M14.2667')),
};
