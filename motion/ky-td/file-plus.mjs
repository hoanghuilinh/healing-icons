import { spec } from "./_td.mjs";
import goc from "../ky/file-plus.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuGiay, phat, hinhGiay } from "./_giay.mjs";
const DUR = 1000, HAI = thieuGiay(10.3947, 15.7427);
const DAU = { o: "19.6667 17.6667", deu: 90, r: "130S -18, 155L -18, 345S 97, 500G 88, 730G 90", tx: "130S 1.1, 155L 1.1, 350G -.8, 430L -.8, 640G .2, 760G 0", ty: "130S 1, 155L 1, 320G .2, 430L .2, 640G 0" };
// Tờ giấy treo ở góc trên phải, bị cánh dấu cộng quạt tung lên bên trái rồi rủ về.
const than = { o: "18.6667 7", r: "230L 0, 455O 21, 510S 21.5, 720S -3.8, 870S 1.2, 970S 0" };
const M = dua(DUR, DAU), d4 = [[16.3333, 17.6667], [23, 17.6667], [19.6667, 14.3333], [19.6667, 21]];
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi bật to xoay một phần tư vòng như cánh quạt, quạt cả tờ giấy vung lên sang trái quanh góc trên phải, góc gập phất trễ, rồi tờ giấy rủ về quá đà một chút và treo thẳng",
  spec: spec(DUR, {
    than, ...phat(DUR, "270L 1, 430O .55, 640S 1.1, 800G .92, 930G 1"),
    dau: { ...DAU, s: "130S .84, 155L .84, 345G 1.16, 430L 1.16, 620G .97, 740G 1" },
    goc: { o: "12 12", tx: DAU.tx, ty: DAU.ty },
    ...moc(DUR, HAI, than, null, (t) => { const q = d4.map((p) => M(t, p)); return [[q[0], q[1]], [q[2], q[3]]]; }, { ho: 4.15, v: 1.8 }),
  }, { tron: true }),
  // Góc trang dưới và bên phải dấu cũng hở theo dấu, không theo trang, nên giấy văng ra thì liền góc.
  ve: hinhGiay(goc.ve, HAI, (s) => s.replace(/data-part="than" fill="#000" d="(M1[67][^"]*)"/, 'data-part="goc" fill="#000" d="$1"')),
};
