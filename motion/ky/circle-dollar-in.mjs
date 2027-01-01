import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { lun } from "./circle-arrow-down.mjs";
import { A_VAO, CUNG, DIA, DIA9, TEN_VAO, TEN_VAO_TO, V45 } from "./circle-coin-in.mjs";
import { DOLA, DOLA_NET, DOLA_TO, ep, khuyet, nghiSom, soi } from "./circle-dollar-down.mjs";
// Đô la phồng to riêng của icon này: đốt vẽ sẵn ở cỡ TO (giữa xẹp nhất và phồng nhất) rồi thu phóng về, nên cung ít răng cưa mà không cần nhiều đốt.
// goi .25: chồng nhiều hơn thì mép cung gợn răng cưa, ít hơn thì lộ khe nối.
// Bốn đầu nét là chấm tròn riêng (o0 đến o3) không bị kéo méo, nét thụt vào LUI cho chấm trùm kín.
const TO = 1.2, LUI = 0.35, to = ([x, y]) => [12 + (x - 12) * TO, 12 + (y - 12) * TO], ve0 = ([x, y]) => [12 + (x - 12) / TO, 12 + (y - 12) / TO];
const DAU = [DOLA[0][0].tu, DOLA[0].at(-1).den, DOLA[1][0].tu, DOLA[2][0].tu];
const S = soi("s", DOLA.map((m, k) => m.map((d, i) => {
  if (!d.tu) return { ...d, tam: to(d.tam), r: +(d.r * TO).toFixed(4), n: 6 };
  const tu = to(d.tu), den = to(d.den);
  if (!k) { if (!i) tu[0] -= LUI; else if (i === m.length - 1) den[0] += LUI; } else tu[1] += k === 1 ? LUI : -LUI;
  return { tu, den };
})), { kin: true, goi: 0.25 });
const so = (c) => S.net(c) + DAU.map((_, i) => { const s = mang("o" + i, "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", c === 2 ? 2 : 1, AN); return c === "#000" ? s.replaceAll("currentColor", "#000") : s; }).join("");
const phong = (dur, dola) => {
  const moc = [["1L", {}], ...dola].map(([m, { to: k = 1, ...d }]) => [m, ep({ doc: k, ngang: k, ...d })]);
  const cham = DAU.map((p, i) => ["o" + i, { o: "12 12", ...Object.fromEntries(["tx", "ty"].map((n, j) => [n, `0L ${+(p[j] - 12).toFixed(3)}, ${moc.map(([m, f]) => `${m} ${+(f(p)[j] - 12).toFixed(3)}`).join(", ")}`])), op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` }]);
  const gon = (v) => v.replace(/-?\d+\.\d{4,}/g, (x) => +(+x).toFixed(3)); // ba số lẻ là đủ, file nhẹ hơn
  const dot = Object.entries(S.di(dur, moc.map(([m, f]) => [m, (p) => f(ve0(p))]))).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([n, x]) => [n, gon(x)]))]);
  return { ...Object.fromEntries(dot), ...Object.fromEntries(cham) };
};
/** dola: [[mốc, { to, dat: [x, y], ... như ep }], ...] */
export const bom = (dur, { ten: t, vong, khe, dola }) => spec(dur, {
  ...nghiSom(dur), ...V45.di(dur, vong), vn: lun(dur, { h: 225, ...vong }, 10.6667), // Fill: đĩa khoét hiện sau và tắt trước chữ khoét, hình nghỉ gối lên cả hai đầu, không thì lỗ chữ bị lấp 1 ms.
  vf: { ...lun(dur, { h: 225, ...vong }, 10.6667), op: `0L 0, 1L 0, 2L 1, ${dur - 5}L 1, ${dur - 4}L 0` }, yf: { o: "12 12", op: `0L 1, 2L 1, 3L 0, ${dur - 7}L 0, ${dur - 6}L 1` },
  ...A_VAO.di(dur, t), kh: { o: "12 12", ...khe },
  ...phong(dur, dola),
}, { tron: true });
const dola = net("yen", DOLA_NET) + so(1), lo = khuyet(TEN_VAO.join(""), true), ten = (c) => TEN_VAO.map((d) => net("yen", d, c)).join("") + A_VAO.net(c);
export default {
  y: "Như bơm hơi: mũi tên rút lại làm ký hiệu đô la xẹp bớt, rồi đẩy vào hai nhịp, mỗi nhịp đô la phồng to thêm một nấc, nhịp sau căng cả đồng tiền, rồi hơi xì dần về cỡ cũ",
  spec: bom(980, {
    ten: {
      mui: "2L 0, 130S -1.3, 140L -1.3, 255S .8, 275L .8, 380S -1.3, 390L -1.3, 520S 1.3, 585L 1.3, 830S .05, 900L .13, 965G 0",
      duoi: "2L .14, 130S .14, 140L .14, 255S 1.1, 275L 1.1, 380S .13, 390L .13, 520S 1.3, 585L 1.3, 830S .13, 900L .13, 965G 0",
      ty: "3S -.2, 140L -.2, 255S -.4, 275L -.4, 380S -.13, 390L -.13, 520S -.3, 585L -.3, 830S -.13, 900L -.13, 965G 0",
    },
    khe: { tx: "140L 0, 255S -.5, 275L -.5, 380S 0, 390L 0, 520S -.5, 585L -.5, 830S 0", ty: "140L 0, 255S -.2, 275L -.2, 380S 0, 390L 0, 520S -.15, 585L -.15, 830S 0" },
    dola: [["140S", { to: 0.9, dat: [0.3, 0.3] }], ["185L", { to: 0.9, dat: [0.3, 0.3] }], ["300S", { to: 1.05, dat: [-0.2, -0.25] }], ["430L", { to: 1.03, dat: [-0.2, -0.25] }], ["565S", { to: 1.22, dat: [-1.05, -1.15] }], ["615L", { to: 1.22, dat: [-1.05, -1.15] }], ["850S", { to: 0.97 }], ["945G", {}]],
    vong: { dat: "430L 0, 565S .5, 615L .5, 850S -.1, 945G 0", doc: "430L 0, 565S .05, 615L .05, 850S -.01, 945G 0", ngang: "430L 0, 565S .05, 615L .05, 850S -.01, 945G 0" },
  }),
  ve: {
    outline: net("yen", DOLA_NET, 2) + so(2) + ten(1) + net("yen", CUNG) + V45.net(1),
    "outline-duo": khoet(lo, mang("vg", DIA9, 2, 'opacity=".3"'), "n") + dola + ten(1) + net("yen", CUNG) + V45.net(1),
    fill: mang("yf", "m14.2123 21.7877c-.5671-.5664-.8789-1.3196-.8789-2.1211s.3119-1.5547.8789-2.1211l3.3333-3.3333c.5664-.5671 1.3196-.8789 2.1211-.8789s1.5547.3119 2.1211.8789c.194.1937.3461.4153.4781.6475.2544-.9117.4008-1.8681.4008-2.8597 0-5.8815-4.7852-10.6667-10.6667-10.6667S1.3333 6.1185 1.3333 12s4.7852 10.6667 10.6667 10.6667c.9432 0 1.8533-.1351 2.7251-.3663l-.5128-.5127Zm-1.2123-4.7877c0 .5521-.4479 1-1 1s-1-.4479-1-1v-.3333h-1.3333c-.5521 0-1-.4479-1-1s.4479-1 1-1h3.1667c.4596 0 .8333-.3737.8333-.8333s-.3737-.8333-.8333-.8333h-1.6667c-1.5625 0-2.8333-1.2708-2.8333-2.8333 0-1.5065 1.1816-2.7421 2.6667-2.8288v-.3379c0-.5521.4479-1 1-1s1 .4479 1 1v.3333h1.3333c.5521 0 1 .4479 1 1s-.4479 1-1 1h-3.1667c-.4596 0-.8333.3737-.8333.8333s.3737.8333.8333.8333h1.6667c1.5625 0 2.8333 1.2708 2.8333 2.8333 0 1.5065-1.1816 2.7421-2.6667 2.8288v.3379Z") + khoet(lo + so("#000"), mang("vf", DIA, 1, AN), "f") + mang("yen", TEN_VAO_TO, 2) + A_VAO.net(2),
    "fill-duo": khoet(lo, mang("vn", DIA, 2, 'opacity=".4"'), "n") + mang("yen", TEN_VAO_TO) + A_VAO.net(1) + mang("yen", DOLA_TO) + so(1),
  },
};
