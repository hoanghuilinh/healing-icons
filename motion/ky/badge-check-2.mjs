import { spec, net, mo, khoet } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { netDen } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Con dấu cao su: cả huy hiệu dập xuống mặt bàn, mũi răng dưới bẹp trước, thân lùn và bè ra; vẽ lại bằng toạ độ nên nét luôn dày 2 =====
const n = (x) => `${+x.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), DAY = 21.3473, RANG = 2.3473;
const HINH = "M20.9573 11.0573 19 9.1V6.3333C19 5.5973 18.4027 5 17.6667 5H14.9L12.9427 3.0427C12.4213 2.5227 11.5773 2.5227 11.0573 3.0427L9.1 5H6.3333C5.5973 5 5 5.5973 5 6.3333V9.1L3.0427 11.0573C2.5213 11.5773 2.5213 12.4227 3.0427 12.9427L5 14.9V17.6667C5 18.4027 5.5973 19 6.3333 19H9.1L11.0573 20.9573C11.5787 21.4773 12.4227 21.4773 12.9427 20.9573L14.9 19H17.6667C18.4027 19 19 18.4027 19 17.6667V14.9L20.9573 12.9427C21.4787 12.4227 21.4787 11.5773 20.9573 11.0573Z";
const TICH = "M8.1667 12.636 10.6027 15.3333 15.8333 8.6667";
// Dáng động: nửa phải viết từ răng trên xuống răng dưới, nửa trái soi gương; mỗi góc bo là [vào, đỉnh góc, ra].
const NUA = [[14.9, 5], [[17.6667, 5], [19, 5], [19, 6.3333]], [19, 9.1], [[20.9573, 11.0573], [21.85, 12], [20.9573, 12.9427]], [19, 14.9], [[19, 17.6667], [19, 19], [17.6667, 19]], [14.9, 19], [[12.9427, 20.9573], [12, 21.85], [11.0573, 20.9573]]];
const SOI = [...NUA].slice(0, -1).reverse().map((g) => (Array.isArray(g[0]) ? [...g].reverse().map(([x, y]) => [24 - x, y]) : [24 - g[0], g[1]]));
/** p: 0 là hình nghỉ, 1 là bẹp hết (thấp còn 0,8, bè thêm 0,09, mũi dưới tù đi một nửa), âm là vươn cao. Đáy đứng yên, trái phải luôn đối xứng. */
const dau = ([p]) => {
  if (!p) return HINH;
  const e = Math.max(0, p), M = ([x, y]) => { const u = DAY - y, r = RANG * (1 - 0.55 * e); return [12 + (x - 12) * (1 + 0.09 * p), DAY - (u < RANG ? (u * r) / RANG : u - RANG + r) * (1 - 0.14 * p)]; };
  let X = 0, Y = 0, d = "";
  const noi = (...k) => k.map((v, i) => (i && v[0] !== "-" ? " " : "") + v).join(""), toi = (c, ...q) => { const k = q.map(M).flatMap(([x, y]) => [x - X, y - Y]).map((v) => +v.toFixed(2) + 0), a = k.at(-2), b = k.at(-1); d += c === "l" && !a ? `v${n(b)}` : c === "l" && !b ? `h${n(a)}` : c + noi(...k.map(n)); X += a; Y += b; };
  toi("M", [12.9427, 3.0427]);
  for (const g of [...NUA, ...SOI]) if (Array.isArray(g[0])) { toi("l", g[0]); toi("q", g[1], g[2]); } else toi("l", g);
  toi("l", [11.0573, 3.0427]); toi("q", [12, 2.15], [12.9427, 3.0427]);
  return d + "Z";
};
/** som: phần lún của dấu tích đi sớm hơn bấy nhiêu ms, để khớp lúc thân đổi dáng; bep: mốc bẹp; ty, r: cả con dấu nhấc và ngả quanh mũi dưới; nay: dấu tích nẩy riêng (cộng với phần lún theo thân); tich: các kênh khác của dấu tích. */
export const dapDau = (dur, { bep, ty, r, nay, tich, som = 8 }) => {
  const B = doc("tx", bep, dur), N = doc("ty", nay, dur), P = dangNe(dur, "h", giuNac(dur, (t) => [B(t)], [0.1]), [0.01], { up: "dau", tranh: [ty, r] });
  const V = (c) => lopDang(P, dau, "net", c), T = (c) => net("tich", TICH, c);
  return {
    spec: spec(dur, { ...P.bp, dau: { o: `12 ${DAY}`, ty, r }, tich: { o: "12 12", up: "dau", ty: ghi((t) => (t < 1 ? 0 : 1.9 * B(Math.min(dur, t + som)) + N(t)), dur), ...tich } }, { tron: true }),
    ve: { outline: V(1) + T(2), "outline-duo": mo(0.3, lopDang(P, dau, "mang", 2)) + V(1) + T(1), fill: khoet(netDen("tich", TICH), lopDang(P, dau, "dac")), "fill-duo": mo(0.4, lopDang(P, dau, "dac", 2)) + T(1) },
  };
};
export default {
  y: "Đóng dấu: huy hiệu nhấc lên ngả ra rồi dập thẳng xuống, mũi răng dưới bẹp dí, thân lùn và bè ra như cao su, dấu tích bên trong bị ép dẹt rồi bung lại, huy hiệu bật cao theo rồi đứng yên",
  ...dapDau(880, {
    ty: "130S -1.25, 165L -1.25, 270F 1.5, 400L 1.5, 540S -.3, 700S 0", r: "130S -7, 165L -7, 262G 0",
    bep: "165L 0, 215S -.15, 268L -.1, 335O 1, 385L 1, 530S -.35, 660S .14, 790S 0",
    nay: "268L 0, 340O .5, 385L .5, 555S -.4, 690S .1, 810S 0",
    tich: { sy: "258L 1, 325O .82, 385L .82, 545S 1.05, 690S .97, 810S 1", sx: "258L 1, 325O 1.1, 385L 1.1, 545S 1.04, 690S .98, 810S 1" },
  }),
};
