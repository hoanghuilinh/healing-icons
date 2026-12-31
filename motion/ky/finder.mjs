import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { tai, khung, netDen } from "./file.mjs";
const N = 14, DOAN = 0.5984, RAD = Math.PI / 180;
/** Miệng là một cung liền: a nửa góc cong (độ), l dài cung, x dịch ngang. Chia 14 khúc ngắn chỉ dời và quay, nên cười rộng tới đâu nét vẫn dày 2. */
export const mieng = (dur, { a, l, x }) => {
  const A = track("tx", `0L 30, ${a}`, dur), L = track("tx", `0L 8.3776, ${l}`, dur), X = track("tx", x, dur);
  const doan = (i) => khung(dur, "12 17", undefined, (t) => {
    const g = tai(A, t) * RAD, r = tai(L, t) / (2 * g), p = (u) => [r * Math.sin(u), -r * (1 - Math.cos(u))];
    const [x0, y0] = p(-g + (2 * g * i) / N), [x1, y1] = p(-g + (2 * g * (i + 1)) / N);
    return { tx: x0 + tai(X, t), ty: y0, r: Math.atan2(y1 - y0, x1 - x0) / RAD, sx: Math.hypot(x1 - x0, y1 - y0) / DOAN };
  });
  return { mieng: { o: "12 17", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, ...Object.fromEntries(Array.from({ length: N }, (_, i) => [`m${i}`, { ...doan(i), op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` }])) };
};
// Mỗi khúc là một mảng cụt đầu chỉ gối 0,1 lên khúc bên (gối cả bề dày thì mép nét sậm lên ở cỡ nhỏ), thêm lưỡi hẹp ở lõi nét luồn sang khúc bên để mối nối không hở sọc. Hai đầu miệng bo tròn.
const X1 = 12.1 + DOAN, LUOI = `V16.5H${X1 + 0.4}V17.5H${X1}V18`, khuc = (i) => (i === 0 ? `M${X1} 16${LUOI}H12a1 1 0 0 1 0 -2Z` : i === N - 1 ? `M11.9 16H${X1 - 0.1}a1 1 0 0 1 0 2H11.9Z` : `M11.9 16H${X1}${LUOI}H11.9Z`);
const cung = (f) => Array.from({ length: N }, (_, i) => f(`m${i}`, khuc(i))).join("");
const VUONG = "M17.6667 3.6667H6.3333C4.8606 3.6667 3.6667 4.8606 3.6667 6.3333V17.6667C3.6667 19.1395 4.8606 20.3333 6.3333 20.3333H17.6667C19.1395 20.3333 20.3333 19.1395 20.3333 17.6667V6.3333C20.3333 4.8606 19.1395 3.6667 17.6667 3.6667Z";
const VUONGT = "M6.3333 2.6667C4.3084 2.6667 2.6667 4.3076 2.6667 6.3333V17.6667C2.6667 19.6924 4.3084 21.3333 6.3333 21.3333H17.6667C19.6916 21.3333 21.3333 19.6924 21.3333 17.6667V6.3333C21.3333 4.3076 19.6916 2.6667 17.6667 2.6667H6.3333Z";
const MUI = "M13.056 3.6667C10.584 8.3333 10.6667 13 10.6667 13H13.3613", MIENG = "M16 15.9293C14.8227 16.6107 13.4573 17 12 17 10.5427 17 9.176 16.6107 8 15.9293", MAT1 = "M7.6667 9V10.3333", MAT2 = "M16.3333 9V10.3333";
// Bản Fill: sống mũi là khe trắng, kéo dài quá mép trên để khe luôn thông ra ngoài khi mũi đưa đi.
const KHE = "M16.4 0L14.8133 2.6667C14.268 3.5587 13.9333 4.1453 13.9253 4.1613C12.2747 7.2787 11.8293 10.4467 11.7093 12H13.3613C13.9133 12 14.3613 12.448 14.3613 13S13.9133 14 13.3613 14H10.6667C10.1213 14 9.676 13.5627 9.6667 13.0173C9.664 12.8173 9.608 8.0373 12.172 3.1987C12.1947 3.1587 12.3027 2.9693 12.48 2.6667L14.0 0Z";
const MUID = "M14.7024 2.6667 13.9397 4.1348C12.7684 6.346 12.1974 8.5684 11.921 10.2459 11.8062 10.9429 11.7429 11.5414 11.7082 12H13.3613C13.9136 12 14.3613 12.4477 14.3613 13 14.3613 13.5523 13.9136 14 13.3613 14H10.6667C10.1213 14 9.6765 13.5631 9.6668 13.0177C9.6667 12.9 9.62 8.02 12.1704 3.2021L12.4486 2.6667H14.7024Z";
const DUR = 940;
export default {
  y: "Khuôn mặt nhắm tịt mắt, chúm miệng rụt xuống, rồi mắt mở bừng, miệng cười toe toét, mũi hếch theo và đầu nghiêng sang bên, cười xong ngẩng thẳng lại",
  spec: spec(DUR, {
    root: { o: "12 12", r: "150O -5, 205L -5, 400G 11, 500L 11, 700G -2, 850G 0", ty: "150O 1.1, 205L 1.1, 400G -.6, 500L -.6, 700G .2, 850G 0", sy: "150O .95, 205L .95, 360O 1.02, 520G 1" },
    hop: { o: "12 12" },
    mui: { o: "12 2.6667", k: "150O -3, 205L -3, 385O 4.5, 500L 4.5, 700G -1, 850G 0" },
    ...Object.fromEntries([["mat1", "7.6667"], ["mat2", "16.3333"]].map(([n, x]) => [n, { o: `${x} 9.6667`, tx: "150O -.3, 205L -.3, 385O .8, 500L .8, 700G 0", ty: "110O .7, 215L .7, 330O -.7, 500L -.7, 700G 0", sy: "30L 1, 115G .47, 215L .47, 300O 1.2, 500L 1.2, 640G 1", sx: "30L 1, 115G 1.2, 215L 1.2, 300O 1, 500G 1" }])),
    ...mieng(DUR, { a: "150O 13, 205L 13, 385O 60, 500L 60, 700G 27, 850G 30", l: "150O 6.6, 205L 6.6, 385O 10.6, 500L 10.6, 700G 8.2, 850G 8.3776", x: "150O -.2, 205L -.2, 385O .5, 500L .5, 700G 0" }),
  }, { tron: true }),
  ve: {
    outline: net("mui", MUI, 2) + net("mieng", MIENG, 2) + cung((n, d) => mang(n, d, 2, AN)) + net("mat1", MAT1, 2) + net("mat2", MAT2, 2) + net("hop", VUONG),
    "outline-duo": mang("hop", VUONG, 2, 'opacity=".3"') + net("mui", MUI) + net("mieng", MIENG) + cung((n, d) => mang(n, d, 1, AN)) + net("mat1", MAT1) + net("mat2", MAT2) + net("hop", VUONG),
    fill: khoet(den("mui", KHE) + netDen("mieng", MIENG) + cung((n, d) => den(n, d, AN)) + netDen("mat1", MAT1) + netDen("mat2", MAT2), mang("hop", VUONGT)),
    "fill-duo": mang("hop", VUONGT, 2, 'opacity=".4"') + mang("mui", MUID) + net("mieng", MIENG) + cung((n, d) => mang(n, d, 1, AN)) + net("mat1", MAT1) + net("mat2", MAT2),
  },
};
