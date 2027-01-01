import { spec, ghi } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-bold-right.mjs";
import { tenDam } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 1060;
// Lộn một vòng: vào và ra 90 ms, giữa quay đều 18 độ mỗi khung hình để không loé hình.
const A = 235, B = 655, NHAP = 90, TU = 13, TOI = -344;
const lon = (x) => { const v = 1 / (B - A - NHAP), t = Math.min(x - A, B - x); const k = t < NHAP ? (v * t * t) / 2 / NHAP : v * (t - NHAP / 2); return TU + (TOI - TU) * (x - A < B - x ? k : 1 - k); };
const LON = ghi((t) => lon(A + t), B - A).split(", ").slice(1).map((m) => { const [t, v] = m.split("L "); return `${+(+t + A).toFixed(1)}L ${v}`; }).join(", ");
export default {
  y: "Mũi tên chúi mũi thụp sâu xuống rồi bật tung lên khỏi khung, lộn nhào trọn một vòng trên không, đáp xuống bằng mũi, thân dồn lại theo đà và duỗi thẳng",
  spec: spec(DUR, {
    ...tenDam(DUR, HINH, {
      mui: "200S -3, 235L -3, 350O .6, 560L .6, 690S -1, 850S .3, 980S 0", duoi: "200S .9, 235L .9, 330S -.4, 440S 2, 570S 1.4, 690S 2.9, 860S -.4, 980S 0", cup: "235L 0, 330S 1.3, 460S 0, 600S .8, 690S -.9, 850S 0",
    }),
    root: { o: "12 12", deu: 360, ty: "200S 3, 235L 3, 420O -4, 620F 3.2, 670L 3.2, 840S -.7, 980S 0", tx: "235L 0, 420S -.8, 620S .6, 840S 0", r: `200S 13, 235L 13, ${LON}, 690O -347, 850S -364, 980S -360` },
  }, { tron: true }),
  ve: goc.ve,
};
