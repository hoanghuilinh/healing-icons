import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { diem } from "./database-minus.mjs";
import { theo } from "./pin-pen.mjs";
const SAU = "M8.3333 14.3333H4.3333c-.736 0-1.3333-.5973-1.3333-1.3333V3.6667c0-.736.5973-1.3333 1.3333-1.3333H9.6667l2.6667 2.6667v1.3333", GOCS = "M9 2.3333V5H11.6667";
const TRUOC = "M21 12.3333v8c0 .736-.5973 1.3333-1.3333 1.3333h-6.6667c-.736 0-1.3333-.5973-1.3333-1.3333v-9.3333c0-.736.5973-1.3333 1.3333-1.3333h5.3333l2.6667 2.6667Z", GOCT = "M18.3333 9.6667V12.3333H21";
// Tờ sau lúc động là hai nét cùng xuất phát ở mép trên: "trai" đi vòng bên trái xuống hết đáy, "phai" qua góc gập xuống cạnh phải. Đầu nét luôn cách tờ trước ít nhất bằng khe lúc nghỉ; hai tờ tách hẳn thì hai nét gặp nhau ở đáy thành tờ giấy kín.
const NUA = { trai: "M7 2.3333H4.3333C3.5973 2.3333 3 2.9307 3 3.6667V13C3 13.736 3.5973 14.3333 4.3333 14.3333H11", phai: "M6 2.3333H9.6667L12.3333 5V13C12.3333 13.736 11.736 14.3333 11 14.3333H9" };
const KHE = 3.3333, V = 2.4, CUNG = 2.0944 + 3.5; // CUNG: phần cuối của "phai" kể từ ngay trên góc bo dưới phải
const mau = (d) => { const P = diem(d), D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, D }; };
/** Hai tờ giấy quanh đáy của mình: sau, truoc là { tx, ty, r, sx, sy }; ho: { sx, sy } cỡ khoảng hở quanh tờ trước ở Fill Duo. */
export const haiTo = (dur, sau, truoc, ho) => {
  const OS = "7.6667 15.3333", OT = "16.3333 22.6667", S = theo(dur, { o: OS, ...sau }), T = Object.fromEntries(Object.entries(truoc).map(([k, m]) => [k, track(k, m, dur)])), v = (k, t, n) => (T[k] ? tai(T[k], t) : n);
  // Khoảng cách từ một điểm tới đường viền tờ trước (chữ nhật bo góc 1,3333), âm là nằm trong.
  const xa = (t) => { const g = (-v("r", t, 0) * Math.PI) / 180, c = Math.cos(g), s = Math.sin(g), kx = v("sx", t, 1), ky = v("sy", t, 1), X = 16.3333 + v("tx", t, 0), Y = 22.6667 + v("ty", t, 0); return ([x, y]) => { const a = x - X, b = y - Y, u = Math.abs(a * c - b * s) - 4.6667 * kx + 1.3333, w = Math.abs(a * s + b * c + 7 * ky) - 6 * ky + 1.3333; return Math.hypot(Math.max(u, 0), Math.max(w, 0)) + Math.min(0, Math.max(u, w)) - 1.3333; }; };
  const n = Math.round(dur * 0.06), nua = (d, cung) => {
    const { P, D } = mau(d), L = D.at(-1);
    const R = Array.from({ length: n + 1 }, (_, i) => { const t = (dur * i) / n, m = S(t), f = xa(t); for (let j = 1; j < P.length; j++) { const h = f(m(P[j])) - KHE + 0.0005; if (h < 0) { const g = f(m(P[j - 1])) - KHE + 0.0005; return D[j - 1] + (D[j] - D[j - 1]) * (g / (g - h)); } } return L; });
    // Đầu nét đi nhanh nhất V đơn vị mỗi khung hình, luôn về phía ngắn hơn; không dừng lưng chừng ở góc bo để khỏi thành mấu cong.
    for (let i = 1; i <= n; i++) R[i] = Math.min(R[i], R[i - 1] + V);
    for (let i = n - 1; i >= 0; i--) R[i] = Math.min(R[i], R[i + 1] + V);
    if (cung) for (let i = 0; i <= n; i++) if (R[i] < L - 0.01 && R[i] > L - cung) R[i] = L - cung;
    return { ...khung(dur, OS, "sau", (t) => ({ d: (1 - R[Math.round((t * n) / dur)] / L) / 1.01 })), op: `0L 0, 1L 1, ${dur - 1}L 1, ${dur}L 0` };
  };
  return { sau: { o: OS, ...sau }, truoc: { o: OT, ...truoc }, quanh: { o: OT, ...truoc, ...ho }, goc: { o: OS, up: "sau", op: `0L 1, 1L 0, ${dur - 1}L 0, ${dur}L 1` }, trai: nua(NUA.trai), phai: nua(NUA.phai, CUNG) };
};
const quanh = den("quanh", "M13 6.6667H19.3333A4.3333 4.3333 0 0 1 24 11V20.3333A4.3333 4.3333 0 0 1 19.6667 24.6667H13A4.3333 4.3333 0 0 1 8.6667 20.3333V11A4.3333 4.3333 0 0 1 13 6.6667Z"), khe = den("truoc", TRUOC) + `<path data-part="truoc" fill="none" stroke="#000" stroke-width="4.6667" d="${TRUOC}"/>`;
const vien = (c) => net("goc", SAU, c) + net("trai", chia(NUA.trai), c, AN) + net("phai", chia(NUA.phai), c, AN), sau = (c) => vien(c) + khoet(khe, net("sau", GOCS, c) + mang("sau", GOCS + "L9 2.3333Z", c), "g"), truoc = net("truoc", TRUOC) + net("truoc", GOCT) + mang("truoc", GOCT + "L18.3333 9.6667Z"); // góc gập lót kín để không hở sọc giữa ba nét
export default {
  y: "Hai tờ giấy cùng nhấc lên và tách ra, rơi xuống mặt bàn dỗ cho bằng đáy: tờ trước chạm trước, tờ sau rơi thẳng xuống đứng ngang hàng bên trái, cả hai bẹp nhẹ rồi nẩy, tờ sau bật trở lên chỗ cao cũ",
  spec: spec(900, haiTo(900,
    { tx: "150S -1.75, 560L -1.75, 710G 0", ty: "140O -.75, 185L -.75, 395F 7.5, 505O 7.5, 700G -.6, 820G 0", sx: "150S .94, 560L .94, 710G 1", sy: "185L 1, 385F 1.04, 440O .87, 540G 1.03, 700G 1" },
    { tx: "150S 1.75, 560L 1.75, 710G 0", ty: "150O -2, 175L -2, 325F .2, 362O -.5, 405F .2, 500L .2, 590G 0", sx: "150S .94, 560L .94, 710G 1", sy: "175L 1, 320F 1.03, 345O .95, 390G 1, 440O .9, 540G 1.02, 640G 1" },
    { sx: "20L 1, 130S .86, 560L .86, 720G 1", sy: "20L 1, 130S .92, 560L .92, 720G 1" }), { tron: true }),
  ve: {
    outline: sau(2) + truoc,
    "outline-duo": sau(1) + mang("truoc", TRUOC, 2, 'opacity=".3"') + truoc,
    fill: vien(2) + khoet(khe, mang("sau", "M8.6667 2.3333V5C8.6667 5.5523 9.1147 6 9.6667 6H12.3333V5L9.6667 2.3333Z", 2), "g") + mang("truoc", "m21.7067 11.6267-2.6667-2.6667c-.188-.188-.4427-.2933-.7067-.2933h-5.3333c-1.2867 0-2.3333 1.0467-2.3333 2.3333v9.3333c0 1.2867 1.0467 2.3333 2.3333 2.3333h6.6667c1.2867 0 2.3333-1.0467 2.3333-2.3333v-8c0-.2653-.1053-.52-.2933-.7067Zm-1.1213 1.7067h-2.5853c-.368 0-.6667-.2987-.6667-.6667v-2.5853l3.252 3.252Z"),
    "fill-duo": khoet(quanh, mang("sau", "M4.3333 1.3333C3.0451 1.3333 2 2.3784 2 3.6667V13C2 14.2883 3.0451 15.3333 4.3333 15.3333H11C12.2883 15.3333 13.3333 14.2883 13.3333 13V5C13.3333 4.7348 13.228 4.4804 13.0404 4.2929L10.3738 1.6262C10.1862 1.4387 9.9319 1.3333 9.6667 1.3333H4.3333Z", 2, 'opacity=".4"') + mang("sau", "M13.3333 5.3333H10.3333C9.7811 5.3333 9.3333 4.8856 9.3333 4.3333V1.3333L9.6667 1.3333C9.9319 1.3333 10.1862 1.4387 10.3738 1.6262L13.0404 4.2929C13.228 4.4804 13.3333 4.7348 13.3333 5V5.3333Z"), "s")
      + mang("truoc", "M10.6667 11C10.6667 9.7117 11.7117 8.6667 13 8.6667H18.3333C18.5985 8.6667 18.8529 8.772 19.0404 8.9596L21.7071 11.6262C21.8947 11.8138 22 12.0681 22 12.3333V20.3333C22 21.6216 20.9549 22.6667 19.6667 22.6667H13C11.7117 22.6667 10.6667 21.6216 10.6667 20.3333V11Z", 2, 'opacity=".4"') + mang("truoc", "M22 12.6667H19C18.4477 12.6667 18 12.2189 18 11.6667V8.6667H18.3333C18.5985 8.6667 18.8529 8.772 19.0404 8.9596L21.7071 11.6262C21.8947 11.8138 22 12.0681 22 12.3333V12.6667Z"),
  },
};
