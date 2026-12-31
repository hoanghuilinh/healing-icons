import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { quayDeu } from "./msg-quote.mjs";
const TO = "M4.3333 20.3333H19.6667C20.7707 20.3333 21.6667 19.4373 21.6667 18.3333V3.6667H6.3333V18.3333C6.3333 19.4373 5.4373 20.3333 4.3333 20.3333Z", GAY = "M4.3333 20.3333C3.2293 20.3333 2.3333 19.4373 2.3333 18.3333V9";
const TRANG = "M6.3333 2.6667H21.6667C22.2187 2.6667 22.6667 3.1147 22.6667 3.6667V18.3333C22.6667 19.988 21.3213 21.3333 19.6667 21.3333H4.3333V19.3333C4.8853 19.3333 5.3333 18.8853 5.3333 18.3333V3.6667C5.3333 3.1147 5.7813 2.6667 6.3333 2.6667Z";
// Hai dòng chữ: lúc động là nét dài hơn hình gốc 1 đơn vị, vẽ bao nhiêu dài bấy nhiêu, thêm khúc không vẽ tới để nới khung bao.
const X = 10.3333, L = 7.3333, DONG = [["c1", 9.6667], ["c2", 13.6667]];
const chu = (c, f = net) => DONG.map(([n, y]) => f("cy", `M${X} ${y}H17.6667`, c) + f(n, `M${X} ${y}h${L + 1}v1.5v-3`, c, AN)).join("");
/** Tờ báo xoay từ xa bay tới rồi đập vào mặt. root: cả tờ; gay: tờ sau ngả quanh đáy; c1, c2: dãy mốc độ dài từng dòng. */
export const bayToi = (dur, { root, gay, c1, c2 }) => {
  const op = yenDong(dur), dong = (y, m) => ({ o: `${X} ${y}`, op: op.dong, d: `0L ${L}, ${m}, ${dur}L ${L}`.split(",").map((x) => { const [a, v] = x.trim().split(" "); return `${a} ${((1 - v / (L + 5.5)) / 1.01).toFixed(5)}`; }).join(", ") });
  return { root: { o: "12 12", ...root }, gay: { o: "4.3333 20.3333", r: gay }, cy: { o: "12 12", op: op.yen }, c1: dong(9.6667, c1), c2: dong(13.6667, c2) };
};
const DUR = 920;
export default {
  y: "Như tin nóng trong phim: tờ báo lùi ra xa vặn ngược lấy đà, xoay tít trọn một vòng bay tới, đập phập vào mặt người xem, tờ sau văng ra rồi khép lại, hai dòng tít chạy vụt ra",
  spec: spec(DUR, bayToi(DUR, {
    root: { r: `100S -12, ${quayDeu(100, 520, -12, 364, 24)}, 555L 364, 710G 359, 840G 360`, s: "110S .85, 200L .8, 430L .8, 530F 1.03, 565L 1.03, 710G .985, 840G 1" },
    gay: "100S 3, 300S -14, 400L -14, 525F 3.5, 565L 3.5, 700G -2, 830G 0",
    c1: "150S 6, 420L 6, 560O 8.1, 710G 7.3333", c2: "150S 4, 475L 4, 610O 8.1, 760G 7.3333",
  }), { tron: true }),
  ve: {
    outline: net("to", TO) + net("gay", GAY) + chu(2),
    "outline-duo": mang("to", "M6.3333 4.3333H21.6667V17.6667C21.6667 18.7707 20.7707 19.6667 19.6667 19.6667H6.3333V4.3333Z", 2, 'opacity=".3"') + net("to", TO) + net("gay", GAY) + chu(1),
    fill: net("gay", GAY) + khoet(chu(1, (p, d, _, a) => netDen(p, d, 2, a)), mang("to", TRANG)),
    "fill-duo": mo(0.4, mang("gay", "M1.3333 18.3333V8C1.3333 7.4477 1.7811 7 2.3333 7H3.3302V18.4155C3.3302 18.9677 3.778 19.4155 4.3302 19.4155V21.3333C2.6771 21.3333 1.3333 19.9896 1.3333 18.3333Z", 2), mang("to", "M3.3712 20.3744a.959.959 0 1 1 1.918 0a.959.959 0 1 1-1.918 0ZM4.3302 19.4155C4.8825 19.4155 5.3302 18.9677 5.3302 18.4155V3.6667C5.3302 3.1147 5.7813 2.6667 6.3333 2.6667H21.6667C22.2187 2.6667 22.6667 3.1147 22.6667 3.6667V18.3333C22.6667 19.988 21.3213 21.3333 19.6667 21.3333H4.2V19.4Z", 2)) + chu(1),
  },
};
