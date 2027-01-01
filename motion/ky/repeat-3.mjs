import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { nacTheo, netNac } from "./redo-2.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Dùng chung cho repeat (bản tự do): đuôi roi uốn quanh góc bo. Độ dài cung không đổi, chỉ góc uốn đổi nên duỗi thẳng rồi vểnh ngược được. =====
const so = (n) => +n.toFixed(2), RAD = Math.PI / 180, LC = (Math.PI / 2) * 2.6667;
/** Đường đuôi từ (x, y) đi hướng g (độ), rẽ trái phi độ trên cung dài LC (dương là rẽ trái theo mắt nhìn), rồi thẳng thêm dai. */
export const duoiRoi = (x, y, g, phi, dai) => {
  const h = g * RAD, p = phi * RAD, e = h - p;
  let u = x + Math.cos(h) * LC, v = y + Math.sin(h) * LC, c = `L${so(u)} ${so(v)}`;
  if (Math.abs(phi) > 2) { const r = LC / p; u = x + r * (Math.sin(h) - Math.sin(e)); v = y + r * (Math.cos(e) - Math.cos(h)); c = `A${so(Math.abs(r))} ${so(Math.abs(r))} 0 ${Math.abs(phi) > 180 ? 1 : 0} ${phi > 0 ? 0 : 1} ${so(u)} ${so(v)}`; }
  return `${c}L${so(u + Math.cos(e) * dai)} ${so(v + Math.sin(e) * dai)}`;
};
/** Thân và đuôi của một cây roi: mũi ở (20,33 5,67) chỉ phải, đuôi gập xuống. i = 1 là roi dưới (quay nửa vòng quanh tâm). khoa: "góc uốn|đuôi dài". */
const duoi = (khoa, i) => { const [phi, dai] = khoa.split("|").map(Number); return i ? `M3.67 18.33H17.67${duoiRoi(17.6667, 18.3333, 0, phi, dai)}` : `M20.33 5.67H6.33${duoiRoi(6.3333, 5.6667, 180, phi, dai)}`; };
const DAU = ["M17 2.33L20.33 5.67 17 9", "M7 21.67L3.67 18.33 7 15"];
/** Mỗi roi: tx, ty, r (quanh tâm thân roi), uon: góc uốn của đuôi (độ, nghỉ 90), dai: đuôi dài (nghỉ 4). Roi dưới viết cùng chiều roi trên, tự quay nửa vòng. */
export const haiRoi = (dur, A, B) => {
  const o = {}, nac = [], X = [];
  [A, B].forEach((m, i) => {
    const ten = "ab"[i], h = i ? -1 : 1, U = doc("tx", m.uon, dur), D = doc("tx", m.dai, dur), am = (s) => s && (i ? s.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => so(-x)) : s);
    const N = nacTheo(dur, (t) => `${Math.round(U(t) / 7.5) * 7.5}|${Math.round(D(t))}`.replace("-0|", "0|"), ten, "r" + ten);
    o["r" + ten] = gon({ o: i ? "12 18.3333" : "12 5.6667", tx: am(m.tx), ty: am(m.ty), r: m.r }); Object.assign(o, N.parts);
    // Đầu mũi hiện đúng lúc hình nghỉ tắt.
    const T = o[ten + "y"].op.split(", ").map(parseFloat); o[ten + "d"] = { o: "12 12", up: "r" + ten, op: `0L 0, ${so(T[1] + 0.4)}L 0, ${so(T[1] + 1)}L 1, ${so(T[3] - 0.4)}L 1, ${so(T[3] + 0.2)}L 0` }; nac.push(N.nac); X.push([doc("tx", m.tx, dur), h]);
  });
  // Tấm nhạt xô lệch theo hai roi: cạnh trên đi theo roi trên, cạnh dưới theo roi dưới, một phần thôi.
  const [a, b] = X.map(([f, h]) => (t) => 0.5 * h * f(t)), nut = nutCua(A.tx, B.tx);
  o.nen = gon({ o: "12 12", tx: gonMoc((t) => (a(t) + b(t)) / 2, dur, 0.02, nut), k: gonMoc((t) => Math.atan((b(t) - a(t)) / 12.6667) / RAD, dur, 0.15, nut, 0, 2) });
  return { nac, bp: o };
};
const YB = ["M7 21.6667 3.6667 18.3333 7 15", "M3.6667 18.3333H17.6667c1.4733 0 2.6667-1.1933 2.6667-2.6667v-4"], YA = ["M17 2.3333 20.3333 5.6667 17 9", "M20.3333 5.6667H6.3333c-1.4733 0-2.6667 1.1933-2.6667 2.6667v4"];
const TB = "M20.3333 10.6667c-.552 0-1 .448-1 1v4c0 .9187-.748 1.6667-1.6667 1.6667H6.0813l1.6267-1.6267c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-3.3333 3.3333c-.3907.3907-.3907 1.024 0 1.4147l3.3333 3.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-1.6267-1.6267H17.6667c2.0227 0 3.6667-1.644 3.6667-3.6667v-4c0-.552-.448-1-1-1Z";
const TA = "M3.6667 13.3333c.552 0 1-.448 1-1v-4c0-.9187.748-1.6667 1.6667-1.6667H17.9187l-1.6267 1.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.3333-3.3333c.3907-.3907.3907-1.024 0-1.4147l-3.3333-3.3333c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.6267 1.6267H6.3333c-2.0227 0-3.6667 1.644-3.6667 3.6667v4c0 .552.448 1 1 1Z";
export const veHaiRoi = ([na, nb]) => {
  const a = (c) => netNac(na, "a", (k) => duoi(k, 0), c) + net("ad", DAU[0], c, AN), b = (c) => netNac(nb, "b", (k) => duoi(k, 1), c) + net("bd", DAU[1], c, AN), y = (n, Y, c) => net(n, Y.join(""), c);
  return {
    outline: y("by", YB, 2) + b(2) + y("ay", YA) + a(1),
    "outline-duo": mang("nen", "M4 8.3333C4 6.8606 5.1939 5.6667 6.6667 5.6667H17.3333C18.8061 5.6667 20 6.8606 20 8.3333V15.6667C20 17.1395 18.8061 18.3333 17.3333 18.3333H6.6667C5.1939 18.3333 4 17.1395 4 15.6667V8.3333Z", 2, 'opacity=".3"') + y("by", YB) + b(1) + y("ay", YA) + a(1),
    fill: mang("by", TB, 2) + b(2) + mang("ay", TA) + a(1), "fill-duo": mo(0.4, mang("by", TB, 2), b(2)) + mang("ay", TA) + a(1),
  };
};
// ===== repeat-3 =====
const DUR = 950, tre = (s, n) => s.replace(/([\d.]+)(?=[OGFPSL] )/g, (x) => +x + n), N = 8;
const Q = { tx: "8S -2, 10L -2, 16S 2.5, 25L 2.5, 37S -.6, 43S 0", uon: "0L 90, 8S 112, 10L 112, 14F 90, 18L 0, 21O -24, 24S -8, 36S 105, 44S 90", dai: "0L 4, 11L 4, 13S 3, 28L 3, 34S 4" };
const moc = (n) => Object.fromEntries(Object.entries(Q).map(([k, s]) => [k, k60(n && !s.startsWith("0L") ? `${n}L 0, ${tre(s, n)}` : n ? `0L ${s.match(/^0L ([\d.]+)/)[1]}, ${tre(s, n)}` : s)]));
const B = haiRoi(DUR, moc(0), moc(N));
export default {
  y: "Hai cây roi: roi trên co về cuộn chặt đuôi rồi phóng mũi sang phải, khúc gập duỗi phắt thành đường thẳng và vểnh lên, roi dưới phóng trả sang trái ngay sau đó, rồi từng roi cuộn đuôi gập lại như cũ",
  spec: spec(DUR, B.bp, { tron: true }), ve: veHaiRoi(B.nac),
};
