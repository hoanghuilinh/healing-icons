import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/user-search.mjs";
import { thieu, moc, dua, hinh } from "./_vien.mjs";
const DUR = 1060, HAI = thieu([11.8707, 13.0107], [11.8734, 21.6607]), C = [17.3333, 17.3333];
// Đường bay của mặt kính: lên dọc bên phải, vòng qua nóc ngó trên đầu người, rồi trở xuống góc cũ. Cong mềm qua các điểm (Catmull-Rom).
const P = [C, [23.2, 10.6], [20.6, 2.6], [14.6, 0.9], [20.2, 3.6], [22.9, 10.6], C];
const tai = (u) => { const i = Math.min(P.length - 2, Math.floor(u)), f = u - i, q = (j) => P[Math.min(P.length - 1, Math.max(0, j))], [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)); };
const di = doc("t", "140L 0, 420S 3, 470L 3.06, 710S 6", DUR), lui = doc("t", "110S .8, 140L .8, 230S 0, 700L 0, 770O -.5, 900G 0", DUR);
const kinh = { o: C.join(" "), tx: ghi((t) => tai(di(t))[0] - C[0] + lui(t), DUR), ty: ghi((t) => tai(di(t))[1] - C[1] + lui(t), DUR), r: "140L 0, 290S 42, 430S -6, 480L -6, 600S 30, 715S -8, 830G 0", s: "140L 1, 400G 1.12, 500L 1.12, 710S 1" };
const nguoi = { o: "12 22.6667", ty: "150L 0, 345G 3.5, 560L 3.5, 745G -1, 920S 0" };
const vai = { o: "12 22.6667", up: "nguoi", sy: "150L 1, 345G .84, 560L .84, 745G 1.05, 920S 1", sx: "150L 1, 345G 1.04, 560L 1.04, 745G .98, 920S 1" };
const M = dua(DUR, kinh);
export default {
  y: "Kính lúp bay vọt dọc bên phải, vòng qua nóc ngó tìm phía trên, người lẩn thụp xuống dưới khung, kính không thấy bỏ về góc thì người mới trồi đầu lên",
  spec: spec(DUR, {
    kinh, nguoi, vai, dau: { o: "12 6", up: "nguoi", ty: "135L 0, 330G 2.4, 555L 2.4, 755G -.9, 940S 0" },
    ...moc(DUR, HAI, vai, nguoi, (t) => [[M(t, C), M(t, [19.45, 19.45])]], { ho: 6.9, v: 1.6 }),
  }, { tron: true }),
  ve: hinh(goc.ve, HAI),
};
