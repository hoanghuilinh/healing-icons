import { spec, net, mang, mo } from "./_dung.mjs";
// ===== Hàng tiêu đề và cột đầu là hai ngăn đổi chỗ dài ngắn, mũi cong có hai đầu chui vào chỗ vừa trống =====
// Hai mảnh tô chồng nhau thì phần chồng lùi vào 1 đơn vị so với cạnh ngoài, để mép không bị tô đậm hai lần thành bậc. Ngăn gồm đoạn thẳng co giãn dọc theo chính nó (nét vẫn dày 2) và cái đầu chỉ dời. Cột là hàng soi qua đường chéo nên chỉ viết hàng một lần.
const so = (v) => +v.toFixed(4), doi = (m, f) => m.split(",").map((i) => { const [t, v] = i.trim().split(" "); return `${t} ${so(f(+v))}`; }).join(", ");
/** Soi qua đường chéo: đổi chỗ x và y của đường chỉ gồm M, L, C viết tuyệt đối. */
const soi = (d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, "$2 $1");
// Mỗi mảnh: đường vẽ ở hàng ngang, chỗ neo và độ dài để tính co giãn (không có độ dài thì chỉ dời).
const NET = { tren: ["M6.3333 3.6667L17.6667 3.6667", 6.3333, 11.3333], duoi: ["M3.6667 9L20.3333 9", 3.6667, 16.6667], dau: ["M17.6667 3.6667C19.14 3.6667 20.3333 4.86 20.3333 6.3333L20.3333 9"] };
const NEN = { nen: ["M3.6667 6.3333C3.6667 4.86 4.86 3.6667 6.3333 3.6667L16.6667 3.6667L16.6667 9L3.6667 9Z", 3.6667, 16.6667], dau: ["M14 3.6667L17.6667 3.6667C19.14 3.6667 20.3333 4.86 20.3333 6.3333L20.3333 9L14 9Z"] };
const DAU = "L16.9667 3.6667L16.9667 2.6667L17.6667 2.6667C19.6917 2.6667 21.3333 4.3083 21.3333 6.3333L21.3333 7.6667C21.3333 8.219 20.8856 8.6667 20.3333 8.6667L16.9667 8.6667L16.9667 7.6667L";
const DAC = { than: ["M10.6667 2.6667L17.6667 2.6667L17.6667 8.6667L10.6667 8.6667Z", 10.6667, 7], dau: [`M16.2667 3.6667${DAU}16.2667 7.6667Z`] };
const NHAT = { mo: ["M8.6667 2.6667L17.6667 2.6667L17.6667 8.6667L8.6667 8.6667Z", 8.6667, 9], dau: [`M15.2667 3.6667${DAU}15.2667 7.6667Z`] };
const cung = (h) => h.replace('linecap="round"', 'linecap="butt"');
/** hang, cot: mốc dài thêm của hàng và cột (âm là thụt); len, trai: đầu trên và đầu trái của mũi vươn thêm; ca: mốc nghiêng cả hình. */
export const xoayTruc = (dur, { hang, cot, len, trai, ca = {} }) => {
  const bp = { ca: { o: "12 12", ...ca } }, them = (ten, x) => { bp[ten] = { o: "12 12", up: "ca", ...x }; };
  for (const [v, m] of [["h", hang], ["c", cot]]) for (const [n, [, neo, dai]] of Object.entries({ ...NET, ...DAC, ...NHAT, ...(v === "h" ? NEN : {}) })) them(v + n, dai ? { o: v === "h" ? `${neo} 9` : `9 ${neo}`, [v === "h" ? "sx" : "sy"]: doi(m, (x) => 1 + x / dai) } : { [v === "h" ? "tx" : "ty"]: m });
  for (const [v, m, t] of [["l", len, "y"], ["t", trai, "x"]]) { them(`${v}mui`, { [`t${t}`]: doi(m, (x) => -x) }); them(`${v}can`, { o: t === "y" ? "19.6667 17" : "17 19.6667", [`s${t}`]: doi(m, (x) => 1 + x / 4.3333) }); }
  const ve = (B, f) => ["h", "c"].map((v) => Object.entries(B).map(([n, [d, , dai]]) => f(v + n, v === "h" ? d : soi(d), dai)).join("")).join("");
  const mui = (c) => net("ca", "M19.6667 17C19.6667 18.4733 18.4733 19.6667 17 19.6667", c) + [["l", (d) => d], ["t", soi]].map(([v, f]) => cung(net(`${v}can`, f("M19.6667 12.6667L19.6667 17"), c)) + net(`${v}mui`, f("M22 14.6667L19.6667 12.3333L17.3333 14.6667"), c)).join("");
  const khung = net("ca", "M3.6667 6.3333C3.6667 4.86 4.86 3.6667 6.3333 3.6667") + ve(NET, (p, d, dai) => (dai ? cung(net(p, d)) : net(p, d)));
  return {
    spec: spec(dur, bp, { tron: true }),
    ve: {
      outline: khung + mui(2), "outline-duo": mo(0.3, mang("hnen", NEN.nen[0], 2), mang("hdau", NEN.dau[0], 2)) + khung + mui(1),
      fill: mui(2) + mang("ca", "M11.3667 2.6667H6.3333C4.3083 2.6667 2.6667 4.3083 2.6667 6.3333V11.3667H4.6667V8.6667H8.6667V4.6667H11.3667Z") + ve(DAC, (p, d) => mang(p, d)),
      "fill-duo": mo(0.4, ve(NHAT, (p, d) => mang(p, d, 2))) + mui(1) + mang("ca", "M8.6667 8.6667V2.6667H6.3333C4.3133 2.6667 2.6667 4.3133 2.6667 6.3333V8.6667H8.6667Z"),
    },
  };
};
export default {
  y: "Xoay trục: hàng tiêu đề thụt ngắn lại trong khi cột đầu thòi dài xuống, đầu trên của mũi cong chui tót lên chỗ trống, rồi đổi vai, cột thụt lên, hàng bắn dài ra phải, đầu trái của mũi chui vào chân cột, rồi hàng và cột trả nhau độ dài cũ",
  ...xoayTruc(940, {
    hang: "100S .6, 130L .6, 275S -5.6, 365L -5.6, 510S 1.7, 590L 1.7, 740S -.6, 860S 0", cot: "100S -.6, 130L -.6, 275S 1.7, 365L 1.7, 510S -5.6, 590L -5.6, 740S .6, 860S 0",
    len: "100S -.5, 160L -.5, 325S 5.6, 335L 5.6, 455S -1.3, 600L -1.3, 745S .3, 870S 0", trai: "100S -.5, 130L -.5, 260S -1.3, 395L -1.3, 560S 5.6, 570L 5.6, 690S -.5, 870S 0",
  }),
};
