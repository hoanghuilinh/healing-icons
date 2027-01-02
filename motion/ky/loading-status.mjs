import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { netDen } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { nacMin } from "./v-shaped-arrow-down.mjs";
// ===== Bánh xe trên dây võng: mỗi nấc nan quay 60 độ là một nấc bánh trĩu xuống kéo dây, rồi dây bật bánh lên =====
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), MO = [1, 0.25, 0.4, 0.55, 0.7, 0.85];
/** Sáu nan từ bán kính a tới b, bắt đầu từ đỉnh, đi ngược chiều kim đồng hồ. */
const nan = (a, b) => MO.map((_, i) => { const g = (i * Math.PI) / 3, p = (r) => `${s4(12 - r * Math.sin(g))} ${s4(12 - r * Math.cos(g))}`; return `M${p(b)}L${p(a)}`; }), s4 = (n) => +n.toFixed(4);
/** Hai đoạn dây: đầu ngoài buộc cố định, đầu trong dính vào hông bánh. */
const day = ([y]) => (y ? `M1.3333 12L4.3333 ${s(12 + y)}M22.6667 12L19.6667 ${s(12 + y)}` : "M1.3333 12H4.3333M22.6667 12H19.6667");
/** y: mốc bánh xuống, lên; r: mốc nan quay từng nấc; ngang: mốc bánh chao ngang. */
export const banhDay = (dur, { y, r }) => {
  const P = dangNe(dur, "w", nacMin(dur, [doc("ty", y, dur)], [0.3], [0.1]), [0.02]), tron = (q, k) => `M${s4(12 - q)} 12a${q} ${q} 0 1 0 ${s4(2 * q)} 0a${q} ${q} 0 1 0 ${s4(-2 * q)} 0${k ?? "Z"}`;
  const vien = net("v", tron(7.6667)), nanMau = (c, a = 3, b = 4) => nan(a, b).map((d, i) => net("nan", d, c, i ? `opacity="${MO[i]}"` : "")).join(""), dia = (c) => mang("v", tron(8.6667), c);
  return {
    spec: spec(dur, { ...P.bp, v: { o: "12 12", ty: y }, nan: { o: "12 12", up: "v", r } }, { tron: true }),
    ve: {
      outline: lopDang(P, day, "net") + vien + nanMau(2), "outline-duo": mang("v", tron(7.6667), 2, 'opacity=".3"') + lopDang(P, day, "net") + vien + nanMau(1),
      fill: khoet(nan(3.3333, 4.6667).map((d) => netDen("nan", d)).join(""), dia(1)) + lopDang(P, day, "net"),
      "fill-duo": mo(0.4, lopDang(P, day, "net", 2) + dia(2)) + nanMau(1, 3.3333, 4.6667),
    },
  };
};
export default {
  y: "Bánh xe trên dây: nan quay cạch từng nấc theo chiều nan sáng kéo đuôi mờ, mỗi nấc bánh trĩu thêm một bậc kéo võng hai đoạn dây hai bên, tới nấc thứ ba thì dây căng hết cỡ bật bánh nẩy lên, nan quay nốt ba nấc theo đà rồi bánh treo yên",
  ...banhDay(980, {
    y: "40L 0, 100O .9, 165L .9, 225O 1.8, 290L 1.8, 350O 2.8, 420L 2.8, 545G -2.7, 585L -2.7, 740S .8, 870S 0",
    r: "40L 0, 105L -60, 165L -60, 230L -120, 290L -120, 355L -180, 440L -180, 505L -240, 565L -240, 630L -300, 695L -300, 765L -360",
  }),
};
