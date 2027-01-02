import { spec, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { MIN, nacNhanh } from "./scale-from-top-right-2.mjs";
import { gon, lopGon } from "./rect-layout-grid-3.mjs";
// Ba lớp góc là ba làn sóng âm quanh góc trên phải. Toạ độ [u, v] từ góc neo (20.3333, 3.6667): u sang trái, v xuống dưới.
const X = 20.3333, Y = 3.6667, p = (u, v) => `${gon(X - u)} ${gon(Y + v)}`;
/** Bán kính góc của lớp cạnh e: w 0 là góc bo lúc nghỉ, 1 là tròn hẳn thành một phần tư vòng. */
const bk = (e, w, r0) => r0 + w * (e - r0);
const lan = (e, r, dai = 0) => `M${p(e, -dai)}V${gon(Y + e - r)}A${gon(r)} ${gon(r)} 0 0 0 ${p(e - r, e)}H${gon(X + dai)}`;
/** Mảng từ góc neo tới lớp; no: nới qua viền khung ở góc neo; g: góc bo ở góc neo. */
const quat = (e, r, no, g) => `M${p(g - no, -no)}H${gon(X - e)}V${gon(Y + e - r)}A${gon(r)} ${gon(r)} 0 0 0 ${p(e - r, e)}H${gon(X + no)}V${gon(Y + g - no)}A${gon(g)} ${gon(g)} 0 0 0 ${p(g - no, -no)}Z`;
// Lớp ngoài là cả khung: ba góc kia giữ bo 2,6667, góc dưới trái tròn theo sóng.
const vo = (e, r, no = 0) => { const k = e + no, b = 2.6667 + no, R = r + no; return `M${p(k, b - no)}A${gon(b)} ${gon(b)} 0 0 1 ${p(k - b, -no)}H${gon(X + no - b)}A${gon(b)} ${gon(b)} 0 0 1 ${p(-no, b - no)}V${gon(Y + k - b)}A${gon(b)} ${gon(b)} 0 0 1 ${p(b - no, k)}H${gon(X - k + R)}A${gon(R)} ${gon(R)} 0 0 1 ${p(k, k - R)}Z`; };
/** e1, e2, e3: mốc ba lớp nới ra (lớp trong tới gần lớp ngoài thì đẩy nó đi, khe giữa hai nét 0,9); tron: mỗi lớp nới tới bao nhiêu thì tròn hẳn. */
export const tiengVong = (dur, { e, tron, nac = 0.5 }) => {
  const E = e.map((m) => doc("tx", m, dur)), tron1 = (f) => nacNhanh(f, nac), f1 = tron1(E[0]), q2 = tron1(E[1]), q3 = tron1(E[2]), f2 = (t) => Math.max(q2(t), f1(t) + 7.3333 + 2.95 - 12), f3 = (t) => Math.max(q3(t), f2(t) + 12 + 2.95 - 16.6667); // lớp ngoài tính từ giá trị đã làm tròn của lớp trong
  const P = [f1, f2, f3].map((f, i) => dangNe(dur, "abc"[i], (t) => [f(t)], [MIN])), [A, B, C] = P, w = (i, x) => Math.max(0, Math.min(1, x / tron[i])), k1 = (c) => lopGon(A, ([x]) => lan(7.3333 + x, bk(7.3333 + x, w(0, x), 1.3333)), "net", c), k2 = (c) => lopGon(B, ([x]) => lan(12 + x, bk(12 + x, w(1, x), 2)), "net", c), k3 = lopGon(C, ([x]) => vo(16.6667 + x, bk(16.6667 + x, w(2, x), 2.6667)), "net");
  const dac = (Q, e0, r0, c, no = 1, g = 3.6667) => lopGon(Q, ([x]) => quat(e0 + x, bk(e0 + x, w(Q === A ? 0 : 1, x), r0), no, g), "mang", c), nen = (c) => lopGon(C, ([x]) => vo(16.6667 + x, bk(16.6667 + x, w(2, x), 2.6667), 1), "mang", c);
  return { spec: spec(dur, Object.assign({}, ...P.map((q) => q.bp)), { tron: true }), ve: {
    outline: k1(2) + k2(2) + k3,
    "outline-duo": mo(0.3, khoet(dac(A, 7.3333, 1.3333, "#000", 2, 0.01), dac(B, 12, 2, 2, 0, 2.6667), "b")) + k1(1) + k3 + k2(1),
    fill: khoet(lopGon(A, ([x]) => lan(5.3333 + x, bk(5.3333 + x, w(0, x), 1.3333), 2.5), "net", "#000") + lopGon(B, ([x]) => lan(12 + x, bk(12 + x, w(1, x), 2), 2.5), "net", "#000"), nen(1) + dac(B, 12, 2, 2) + dac(A, 5.3333, 1.3333, 1), "f"),
    // 0,25 chồng lên 0,2 ra đúng 0,4.
    "fill-duo": mo(0.2, nen(2)) + mo(0.25, dac(B, 12.3333, 2.6667, 2)) + dac(A, 7, 1.3333, 1),
  } };
};
export default {
  y: "Tiếng vọng: lớp góc trong cùng ở góc trên phải rụt lại lấy hơi, rồi bung ra tròn như làn sóng âm, dồn lớp giữa tròn theo bung ra sau một nhịp, lớp giữa dồn góc khung phồng ra sau cùng, rồi từng lớp thu về vuông vắn theo đúng thứ tự, sóng tắt dần",
  ...tiengVong(900, {
    e: ["125S -1.5, 155L -1.5, 295G 4.4, 400L 4.4, 580S -.6, 730S 0", "195L 0, 370G 3.3, 460L 3.3, 640S -.5, 780S 0", "270L 0, 445G 2.4, 530L 2.4, 690S -.35, 830S 0"],
    tron: [4.5, 4, 4],
  }),
};
