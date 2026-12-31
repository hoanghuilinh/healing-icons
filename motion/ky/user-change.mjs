import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen, khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
// Hai người giống hệt nhau, hai mũi tên đối xứng qua tâm (12, 12): quay nửa vòng thì hình trùng lại hình nghỉ.
const tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const V1 = "M1.5267 22.3333C2.1 20.4053 3.8867 19 6 19 8.1133 19 9.9 20.4053 10.4733 22.3333", V2 = "M13.5267 12.6733C14.1 10.7453 15.8867 9.34 18 9.34 20.1133 9.34 21.9 10.7453 22.4733 12.6733";
const T1 = "M.5682 22.0489C1.2643 19.7081 3.4325 18.0007 6 18.0007 8.5676 18.0007 10.7358 19.7081 11.4319 22.0489 11.5219 22.3516 11.4637 22.6788 11.2749 22.9319 11.0862 23.1849 10.7891 23.334 10.4734 23.334H1.5267C1.211 23.334.9139 23.1849.7251 22.9319.5364 22.6788.4782 22.3516.5682 22.0489Z", T2 = "M12.5682 12.3888C13.2643 10.048 15.4325 8.3405 18 8.3405 20.5676 8.3405 22.7357 10.048 23.4319 12.3888 23.5219 12.6914 23.4637 13.0187 23.2749 13.2717 23.0861 13.5248 22.7891 13.6739 22.4733 13.6739H13.5267C13.211 13.6739 12.9139 13.5248 12.7251 13.2717 12.5364 13.0187 12.4782 12.6914 12.5682 12.3888Z";
const cung = (m) => net("than1", "M3.6667 8V7C3.6667 5.1587 5.1587 3.6667 7 3.6667H9.6667", m) + net("mui1", "M7.6667 1L10.3333 3.6667L7.6667 6.3333", m) + net("than2", "M20.3333 16V17C20.3333 18.8413 18.8413 20.3333 17 20.3333H14.3333", m) + net("mui2", "M16.3333 23L13.6667 20.3333L16.3333 17.6667", m);
// Người thứ hai đi phía trước: đầu và vai chừa một khe quanh mình trên người kia.
const CHE = den("p2", tron(18, 4.0067, 4.28)) + netDen("p2", `${V2}Z`, 3.9) + den("p2", `${V2}Z`);
export const DUR = 960;
const GOC = Math.atan2(4.83, -6), RAD = Math.PI / 180;
/** Cả vòng quay nửa vòng quanh tâm: hai mũi tên xoay theo, hai người vẫn đứng thẳng nên không bao giờ đi xuyên nhau. goc: góc quay (độ); duong: nửa rộng, nửa cao của đường đi; co, ten: cỡ người, cỡ mũi tên giữa đường.
 * lach: phần lách thêm để mọi khe đủ rộng (tìm bằng máy), mỗi dòng là hệ số của sin(góc), sin(2 góc), sin(3 góc): ngang, dọc của người 1, người 2; góc, ngang, dọc của mũi tên 1, mũi tên 2. */
export const doiCho = ({ goc, duong: [a, b], co, ten, nhun, lach }) => {
  const Q = doc("r", goc, DUR), N = doc("sy", nhun, DUR), R = (t) => Q(t) * RAD, vua = (t, k) => Math.min(1, k * Math.abs(Math.sin(R(t))));
  const le = (i, t) => lach[i].reduce((s, c, k) => s + c * Math.sin((k + 1) * R(t)), 0);
  const nguoi = (o, h, i) => khung(DUR, o, undefined, (t) => {
    const f = GOC + R(t), w = vua(t, 1.6), e = ((Math.abs(Math.cos(f)) / a) ** 4 + (Math.abs(Math.sin(f)) / b) ** 4) ** -0.25, r = Math.hypot(6, 4.83) * (1 - w) + e * w, c = 1 + (co - 1) * w;
    // Gốc co là giữa người, nhún thì hạ xuống theo chân.
    return { tx: h * (r * Math.cos(f) + 6) + le(i, t), ty: h * (r * Math.sin(f) - 4.83) + le(i + 1, t) + 6.5 * c * (1 - N(t)), sy: c * N(t), sx: c * (2 - N(t)) ** 0.5 };
  });
  const cung = (i) => khung(DUR, "12 12", undefined, (t) => ({ r: Q(t) + le(i, t), tx: le(i + 1, t), ty: le(i + 2, t), s: 1 + (ten - 1) * (vua(t, 1.4) + 0.13 * vua(t, 12) * (1 - vua(t, 2.5))) })), c1 = cung(4), c2 = cung(7);
  return spec(DUR, { p1: nguoi("6 16.8333", 1, 0), p2: nguoi("18 7.1733", -1, 2), than1: c1, mui1: c1, than2: c2, mui2: c2 }, { tron: true });
};
export default {
  y: "Hai người nhún lấy đà, rồi cùng hai mũi tên chạy nửa vòng quanh nhau như đu quay, người này sang hẳn chỗ người kia, quá một chút rồi khớp lại",
  spec: doiCho({
    goc: "170O -7, 200L -7, 590S 184, 740G 180", duong: [6.95, 6], co: 0.9, ten: 0.88, nhun: "150O .96, 195L .96, 270G 1, 590L 1, 665O .965, 800G 1",
    lach: [[1.718, -0.957, 0.679], [0.513, 0.223, 0.626], [-1.722, 1.587, -1.12], [-1.16, -0.79, -0.74], [8.75, -14.602, -4.631], [0.772, -1.051, 0.661], [-1.003, -0.565, 0.998], [4, -17.335, -1.303], [0.324, 1.019, 0.63], [1.435, 0.304, -1.045]],
  }),
  ve: {
    outline: cung(2) + khoet(CHE, net("p1", tron(6, 13.6667, 2.3333)) + net("p1", V1)) + net("p2", tron(18, 4.0067, 2.3333)) + net("p2", V2),
    "outline-duo": cung(1) + khoet(CHE, mang("p1", tron(6, 13.6667, 2.3333), 2, 'opacity=".3"') + net("p1", tron(6, 13.6667, 2.3333)) + net("p1", V1)) + mang("p2", tron(18, 4.0067, 2.3333), 2, 'opacity=".3"') + net("p2", tron(18, 4.0067, 2.3333)) + net("p2", V2),
    fill: cung(2) + khoet(CHE, mang("p1", tron(6, 13.6673, 2.6667)) + mang("p1", T1)) + mang("p2", tron(18, 4.0072, 2.6667)) + mang("p2", T2),
    "fill-duo": cung(1) + khoet(CHE, mang("p1", tron(6, 13.6673, 2.6667), 2, 'opacity=".4"') + mang("p1", T1, 2, 'opacity=".4"')) + mang("p2", tron(18, 4.0073, 2.6667), 2, 'opacity=".4"') + mang("p2", T2, 2, 'opacity=".4"'),
  },
};
