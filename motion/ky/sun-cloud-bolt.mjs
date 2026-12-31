import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { sauMay, cungGoc } from "./moon-cloud.mjs";
import { tai } from "./file.mjs";
const TAM = [15, 9], R = 4, O = "15 9", YEN = "M11.0013 9.1013V9C11.0013 6.7907 12.792 5 15.0013 5C17.2107 5 19.0013 6.7907 19.0013 9C19.0013 9.112 18.9973 9.224 18.988 9.3333";
const MAY = "M17.9345 19H18.3333C20.1747 19 21.6667 17.5079 21.6667 15.6667C21.6667 13.8255 20.1747 12.3333 18.3333 12.3333C17.7827 12.3333 17.2707 12.4799 16.8133 12.7161C16.244 10.58 14.3147 9 12 9C9.6853 9 7.7573 10.5813 7.1867 12.7161C6.7293 12.4799 6.2173 12.3333 5.6667 12.3333C3.8253 12.3333 2.3333 13.8255 2.3333 15.6667C2.3333 17.1628 3.3215 18.4255 4.6792 18.8473", GO = "M15.4467 13.9987C15.7653 13.448 16.2387 12.996 16.8067 12.7027";
const LONG = "M18.3333 19C20.1747 19 21.6667 17.5079 21.6667 15.6667C21.6667 13.8255 20.1747 12.3333 18.3333 12.3333C17.7827 12.3333 17.2707 12.4799 16.8133 12.7161C16.244 10.58 14.3147 9 12 9C9.6853 9 7.7573 10.5813 7.1867 12.7161C6.7293 12.4799 6.2173 12.3333 5.6667 12.3333C3.8253 12.3333 2.3333 13.8255 2.3333 15.6667C2.3333 17.508 3.8253 19 5.6667 19Z";
const KHOI = "M6.5935 11.439C7.5503 9.4125 9.5996 8 12 8C14.4011 8 16.4488 9.4139 17.406 11.4391C17.7012 11.3712 18.0111 11.3333 18.3333 11.3333C20.7269 11.3333 22.6667 13.2731 22.6667 15.6667C22.6667 18.0603 20.7269 20 18.3333 20H5.6667C3.2731 20 1.3333 18.0603 1.3333 15.6667C1.3333 13.2731 3.2731 11.3333 5.6667 11.3333C5.9887 11.3333 6.2984 11.3712 6.5935 11.439Z";
const SET = "M12.3333 14.3333L8.6667 19H11.8733L10.3333 23L14 18.3333H10.7933L12.3333 14.3333Z", DIA = [[12, 14, 5], [5.6667, 15.6667, 3.3333], [18.3333, 15.6667, 3.3333]];
const HO = `<path data-part="set" fill="#000" stroke="#000" stroke-width="6" stroke-linejoin="round" d="${SET}"/>`;
// Bốn tia nắng từ trái sang phải, mỗi tia vẽ từ trong ra ngoài, kèm hướng ra ngoài.
const TIA = [["M9.8147 3.8147L9.3427 3.3427", [-0.7071, -0.7071]], ["M15 1.6667V1", [0, -1]], ["M20.1853 3.8147L20.6573 3.3427", [0.7071, -0.7071]], ["M22.3333 9H23", [1, 0]]];
const LUI = 0.5; // tia co lại thì lùi về phía vành bao nhiêu
const n3 = (v) => +v.toFixed(3);
/** Mây ùn lên che bớt mặt trời, tia nắng co lại còn chấm nhỏ, mây nhả sét rồi xẹp xuống cho nắng bùng ra. set, may, mt: dãy mốc; tat: [lúc tia đầu co lại, cách nhau]; bung: [lúc tia đầu bắn ra, cách nhau]; vuon: tia bắn quá ra bao xa (theo số thứ tự);
 *  lui: tia giữ lùi vào bao nhiêu cho khỏi chạm mép khung (theo số thứ tự); ve: lúc tia về hẳn chỗ. */
export const nangBung = (dur, { set, may, mt, tat: [a0, ac], bung: [b0, bc], vuon, lui = () => 0, ve, kin }) => {
  const vat = { o: O, ...mt }, m = { o: "12 20", ...may };
  // Tia co ngắn còn khoảng nửa và lùi lại gần vành chứ không tắt, rồi từ đó bắn ra.
  const tia = ([d, [x, y]], i) => {
    const a = a0 + ac * i, b = b0 + bc * i, l = -lui(i), u = vuon(i), k = (v) => `${a}L 0, ${a + 130}O ${n3(-LUI * v)}, ${b}L ${n3(-LUI * v)}, ${b + 135}O ${n3((u + l) * v)}, ${b + 165}L ${n3((u + l) * v)}, ${ve}G ${n3(l * v)}, ${dur - 100}L ${n3(l * v)}, ${dur}G 0`;
    return { o: d.slice(1).split(/[A-Z]/)[0], up: "tia", ...(x ? { tx: k(x) } : {}), ...(y ? { ty: k(y) } : {}), d: `${a}L 0, ${a + 130}O .9, ${b}L .9, ${b + 100}O 0`, s: `${a}L 1, ${a + 130}O .78, ${b}L .78, ${b + 100}O 1` };
  };
  // Lúc nghỉ đầu phải vành mặt trời dừng cách mây một khe 3,03; lúc mây ùn lên thì khe khép lại (kin: các mốc 0 đến 1) để vành còn đủ hình, rồi mở ra như cũ.
  const cung = (ho) => sauMay(dur, { tam: TAM, r: R, vat, may: m, dia: DIA, cung: { cT: { a: -90, g: -150, ho: 0 }, cP: { a: -90, g: 150, ho } } }), S = cung(3.033), K = track("d", kin, dur), so = (d) => d.split(", ").map((x) => x.split("L ").map(Number)), G = so(cung(0).cP.d);
  S.cP.d = so(S.cP.d).map(([t, v], i) => `${t}L ${n3(v + (G[i][1] - v) * tai(K, t))}`).join(", ");
  return { set: { o: "12.3333 14.3333", ...set }, mt: vat, tia: { o: O, ty: mt.ty }, may: m, ...S, ...Object.fromEntries(TIA.map((v, i) => [`t${i}`, tia(v, i)])) };
};
const tia = (c) => TIA.map(([d], i) => net(`t${i}`, d, c)).join(""), sets = (c) => mang("set", SET, c) + net("set", SET, c), vong = (c) => net("yen", YEN, c) + net("cT", cungGoc(TAM, R, -90, -150), c, AN) + net("cP", cungGoc(TAM, R, -90, 150), c, AN);
// Tia nắng cũng nằm sau mây.
const nang = (c, may) => khoet(den("may", may), tia(c), "t");
const dia = (r) => `M15 ${9 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const DUR = 940;
export default {
  y: "Mây ùn lên che bớt mặt trời, các tia nắng co lại thành chấm nhỏ, rồi mây xẹp xuống giáng một tia sét, trời quang, mặt trời phồng lên và bốn tia nắng bắn ra lần lượt từ trái sang phải",
  spec: spec(DUR, nangBung(DUR, {
    set: { ty: "190O -2.4, 235L -2.4, 335F -.15, 440O -1, 570G -.15, 840L -.15, 940G 0", sy: "190O .84, 235L .84, 335F 1, 440O .96, 570G 1", tx: "190O .3, 235L .3, 335F 0" },
    may: { sy: "190O 1.1, 235L 1.1, 340F .87, 480O 1.03, 660G .99, 800G 1", sx: "190O .95, 235L .95, 340F 1.025, 480O .995, 660G 1" },
    mt: { ty: "190O .6, 235L .6, 470O .15, 840L .15, 940G 0", s: "190O .95, 280L .95, 460O 1.05, 510L 1.05, 700G .98, 840G 1" },
    tat: [15, 24], bung: [295, 32], vuon: (i) => [1, 0, 1, 0][i], lui: (i) => [0, 0, 0, 0.15][i], ve: 760, kin: "90L 1, 330L 1, 540G 0",
  }), { tron: true }),
  ve: {
    outline: nang(2, LONG) + vong(2) + sets(2) + net("may", GO) + net("may", MAY),
    "outline-duo": khoet(den("may", LONG), mang("mt", dia(4.023), 2, 'opacity=".3"')) + nang(1, LONG) + vong(1) + sets(1) + net("may", GO) + net("may", MAY),
    fill: nang(2, KHOI) + vong(2) + khoet(HO, mang("may", KHOI)) + sets(2),
    "fill-duo": nang(1, KHOI) + mang("may", KHOI, 2, 'opacity=".4"') + khoet(den("may", KHOI), mang("mt", dia(5))) + sets(1),
  },
};
