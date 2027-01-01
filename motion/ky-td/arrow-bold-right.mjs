import { spec, ghi } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-bold-right.mjs";
import { tenDam } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 1000;
// Lộn một vòng: vào và ra 50 ms, giữa quay đều 19 độ mỗi khung hình để không loé hình.
const A = 235, B = 595, NHAP = 50, TU = 13, TOI = -344;
const lon = (x) => { const v = 1 / (B - A - NHAP), t = Math.min(x - A, B - x); const k = t < NHAP ? (v * t * t) / 2 / NHAP : v * (t - NHAP / 2); return TU + (TOI - TU) * (x - A < B - x ? k : 1 - k); };
const LON = ghi((t) => lon(A + t), B - A).split(", ").slice(1).map((m) => { const [t, v] = m.split("L "); return `${+(+t + A).toFixed(1)}L ${v}`; }).join(", ");
export default {
  y: "Mũi tên chúi mũi thụp sâu xuống rồi bật tung lên khỏi khung, lộn nhào trọn một vòng về phía trước, đáp xuống bằng mũi, thân dồn lại theo đà và duỗi thẳng",
  spec: spec(DUR, {
    ...tenDam(DUR, HINH, {
      mui: "200S -3, 235L -3, 350O .6, 520L .6, 640S -1, 800S .3, 930S 0", duoi: "200S .9, 235L .9, 330S -.4, 420S 2, 530S 1.4, 640S 2.9, 810S -.4, 930S 0", cup: "235L 0, 330S 1.3, 430S 0, 560S .8, 640S -.9, 800S 0",
    }),
    root: { o: "12 12", deu: 360, ty: "200S 3, 235L 3, 400O -4, 580F 3.2, 625L 3.2, 800S -.7, 930S 0", tx: "200S -1, 235L -1, 415S 2.4, 580S 1.6, 630L 1.6, 830S 0", r: `200S 13, 235L 13, ${LON}, 635O -347, 800S -364, 930S -360` },
  }, { tron: true }),
  ve: goc.ve,
};
