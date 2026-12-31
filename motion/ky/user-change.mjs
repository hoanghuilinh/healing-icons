import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen, khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
// Hai người giống hệt nhau, cách nhau đúng (12, -9.66): đổi chỗ hẳn thì hình trùng lại hình nghỉ.
const DX = 12, DY = -9.66, tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const V1 = "M1.5267 22.3333C2.1 20.4053 3.8867 19 6 19 8.1133 19 9.9 20.4053 10.4733 22.3333", V2 = "M13.5267 12.6733C14.1 10.7453 15.8867 9.34 18 9.34 20.1133 9.34 21.9 10.7453 22.4733 12.6733";
const T1 = "M.5682 22.0489C1.2643 19.7081 3.4325 18.0007 6 18.0007 8.5676 18.0007 10.7358 19.7081 11.4319 22.0489 11.5219 22.3516 11.4637 22.6788 11.2749 22.9319 11.0862 23.1849 10.7891 23.334 10.4734 23.334H1.5267C1.211 23.334.9139 23.1849.7251 22.9319.5364 22.6788.4782 22.3516.5682 22.0489Z", T2 = "M12.5682 12.3888C13.2643 10.048 15.4325 8.3405 18 8.3405 20.5676 8.3405 22.7357 10.048 23.4319 12.3888 23.5219 12.6914 23.4637 13.0187 23.2749 13.2717 23.0861 13.5248 22.7891 13.6739 22.4733 13.6739H13.5267C13.211 13.6739 12.9139 13.5248 12.7251 13.2717 12.5364 13.0187 12.4782 12.6914 12.5682 12.3888Z";
const cung = (m) => net("than1", "M3.6667 8V7C3.6667 5.1587 5.1587 3.6667 7 3.6667H9.6667", m) + net("mui1", "M7.6667 1L10.3333 3.6667L7.6667 6.3333", m) + net("than2", "M20.3333 16V17C20.3333 18.8413 18.8413 20.3333 17 20.3333H14.3333", m) + net("mui2", "M16.3333 23L13.6667 20.3333L16.3333 17.6667", m);
// Người đi trước che người đi sau, chừa một khe trắng quanh mình.
const CHE = den("p1", tron(6, 13.6667, 4.3)) + netDen("p1", `${V1}Z`, 4.2) + den("p1", `${V1}Z`);
export const DUR = 960;
/** di: phần đường đã đi (0 tới 1) của người trước rồi người sau; cong: độ vồng của đường đi; co: [cỡ người trước, người sau] giữa đường; tx, d: mũi tên dạt ra và rút ngắn; cheo: phần dạt dọc so với dạt ngang; lech: cả hai người cùng nép về góc trên trái giữa đường; khuat: quãng người sau khuất hẳn sau người trước, tắt đi cho khỏi sót sợi mảnh. */
export const doiCho = ({ di: [a, b], cong, co, tx, d, nhun, cheo = 0, lech = 0, khuat }) => {
  const A = doc("tx", a, DUR), B = doc("tx", b, DUR), N = doc("sy", nhun, DUR), S = (p) => Math.sin(Math.PI * Math.min(1, Math.max(0, p)));
  const X = doc("tx", tx, DUR), D = doc("d", d, DUR);
  const nguoi = (o, f, h, c) => khung(DUR, o, undefined, (t) => { const p = f(t), g = S(p); return { tx: h * (DX * p + 0.627 * cong * g) - 0.627 * lech * g, ty: h * (DY * p + 0.779 * cong * g) - 0.779 * lech * g, sy: N(t) * (1 + (c - 1) * g), sx: (2 - N(t)) ** 0.5 * (1 + (c - 1) * g) }; });
  return spec(DUR, {
    p1: nguoi("6 23.3333", A, 1, co[0]), p2: { ...nguoi("18 13.6733", B, -1, co[1]), ...(khuat ? { op: `0L 1, ${khuat[0]}L 1, ${khuat[0] + 1}L 0, ${khuat[1]}L 0, ${khuat[1] + 1}L 1` } : {}) },
    ...Object.fromEntries([[1, -1], [2, 1]].flatMap(([i, h]) => [
      [`than${i}`, khung(DUR, "12 12", undefined, (t) => ({ tx: h * X(t), ty: h * cheo * X(t), d: D(t) }))],
      [`mui${i}`, khung(DUR, "12 12", undefined, (t) => ({ tx: h * (X(t) + D(t) * 8.9), ty: h * cheo * X(t) }))],
    ])),
  }, { tron: true });
};
export default {
  y: "Hai người nhún lấy đà, hai mũi tên dạt ra nhường đường, rồi hai người lướt qua mặt nhau đổi hẳn chỗ, mũi tên chạy vụt dọc cung chốt lại",
  spec: doiCho({
    di: ["150O -.012, 185L -.012, 540S 1.02, 690G 1", "150O -.012, 185L -.012, 540S 1.02, 690G 1"], cong: 0, co: [0.94, 0.9], lech: 0.75, khuat: [342, 373],
    tx: "190G 2.5, 420L 2.5, 660G -.3, 800G 0", d: "190G .13, 420L .13, 640G 0", nhun: "150O .93, 190L .93, 330O 1, 560L 1, 640O .93, 800G 1",
  }),
  ve: {
    outline: cung(2) + khoet(CHE, net("p2", tron(18, 4.0067, 2.3333)) + net("p2", V2)) + net("p1", tron(6, 13.6667, 2.3333)) + net("p1", V1),
    "outline-duo": cung(1) + khoet(CHE, mang("p2", tron(18, 4.0067, 2.3333), 2, 'opacity=".3"') + net("p2", tron(18, 4.0067, 2.3333)) + net("p2", V2)) + mang("p1", tron(6, 13.6667, 2.3333), 2, 'opacity=".3"') + net("p1", tron(6, 13.6667, 2.3333)) + net("p1", V1),
    fill: cung(2) + khoet(CHE, mang("p2", tron(18, 4.0072, 2.6667)) + mang("p2", T2)) + mang("p1", tron(6, 13.6673, 2.6667)) + mang("p1", T1),
    "fill-duo": cung(1) + khoet(CHE, mang("p2", tron(18, 4.0073, 2.6667), 2, 'opacity=".4"') + mang("p2", T2, 2, 'opacity=".4"')) + mang("p1", tron(6, 13.6673, 2.6667), 2, 'opacity=".4"') + mang("p1", T1, 2, 'opacity=".4"'),
  },
};
