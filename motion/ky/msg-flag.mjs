import { spec, track, net, mang, mo, den } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
import { keoCo } from "./message-flag.mjs";
import { tronNe, veTronNe } from "./msg-arrow-right.mjs";
// Lá cờ cùng cỡ với message-flag, nằm thấp hơn 4/3 đơn vị: dùng lại cách uốn vải của keoCo (bốn khúc vải, bốn đoạn mép), chỉ dời gốc xuống.
const H = 4 / 3, so = (v) => +v.toFixed(4), xuong = (o) => { const [x, y] = o.split(" ").map(Number); return `${x} ${so(y + H)}`; };
const y1 = so(13 + H), y2 = so(17 + H), CAN = "M17 23V15";
const V1 = "M18.5 14.3333H17.6667C17.2987 14.3333 17 14.632 17 15V17.6667C17 18.0347 17.2987 18.3333 17.6667 18.3333H18.5", V4 = "M21.5 14.3333H22.3333C22.7013 14.3333 23 14.632 23 15V17.6667C23 18.0347 22.7013 18.3333 22.3333 18.3333H21.5";
const MEP = [["e1", 18.5, y1], ["f1", 18.5, y2], ["e2", 20, y1], ["f2", 20, y2]], RUOT = [["v1", 17, 19.4], ["m2", 18.4, 20.9], ["m3", 19.9, 22.4], ["v4", 21.4, 22.4]].map(([p, a, b]) => [p, `M${a} ${y1}H${b}V${y2}H${a}Z`]);
const BO = ["can", "v1", "m2", "m3", "v4", "e1", "f1", "e2", "f2", "goc"];
/** co: cả cờ quanh chân cán (17, 23); a, b: độ dốc của vải ở sát cán và ở mép ngoài (dương là rủ xuống); than: bong bóng, gốc ở đáy; dat: mốc mảng góc lùi hẳn ra ngoài (0 đến 1) khi cờ bay cao, để thân khép kín phía dưới cờ (bản tự do). */
export const camCo = (dur, { co, a, b, than, dat = [], hep, khe = 1.5, v = 3 }) => {
  const K = keoCo(dur, { co, keo: "1L 0", a, b, than: { r: "1L 0" } }), C = { o: "17 23", ...co };
  const vai = Object.fromEntries(BO.map((p) => [p, { ...K[p], o: xuong(K[p].o) }]));
  // Lúc nghỉ mảng góc lùi vào .1 cho trùng hình gốc, lúc động dịch ra cho mép khuyết thẳng một đường với khoảng hở quanh cán.
  const G = track("tx", ["0L 0", ...dat, `${dur}L 0`].join(", "), dur), lui = (t) => 0.1 * Math.min(1, Math.max(0, Math.min(t, dur - t) - 90) / 40);
  vai.goc = khung(dur, "20 15.3333", "co", (t) => ({ tx: 9 * tai(G, t) - lui(t), ty: 9 * tai(G, t) - lui(t) }));
  const M = theoXien(dur, C), m = Object.fromEntries(["v1", "e1", "f1", "e2", "f2", "v4"].map((p) => [p, theoXien(dur, vai[p])]));
  const vat = (t) => [[17, 23], [17, 14.5], m.v1(t)([17.3, y1]), m.e1(t)([18.5, y1]), m.e2(t)([20, y1]), m.v4(t)([21.5, y1]), m.v4(t)([22.8, y1]), m.v4(t)([23, 15]), m.v4(t)([23, 17.6667]), m.v4(t)([22.8, y2]), m.v4(t)([21.5, y2]), m.f2(t)([20, y2]), m.f1(t)([18.5, y2]), m.v1(t)([17.3, y2])].map(M(t));
    const T = tronNe(dur, { than: { o: "12 22.6667", ...than }, vat, tren: [21.5143, 10.3333], duoi: [13, 21.6041], khe, hep, v });
  // Đường cắt mảng nhạt lùi ra .35 cho trùng nền gốc ở sát chân cán, vẫn nằm dưới hai đầu nét.
  const [X, Y, R] = ["tx", "ty", "r"].map((k) => track(k, T.cat[k], dur)), cat = khung(dur, "0 0", undefined, (t) => { const r = tai(R, t), g = (r * Math.PI) / 180; return { tx: tai(X, t) + 0.35 * Math.cos(g), ty: tai(Y, t) + 0.35 * Math.sin(g), r }; });
  return { co: C, ...vai, ...T, cat };
};
const phang = (s) => s.replace('linecap="round"', 'linecap="butt"');
const vai = (c) => RUOT.map(([p, d]) => mang(p, d, c)).join(""), vien = (c) => net("can", CAN, c) + phang(net("v1", V1, c)) + phang(net("v4", V4, c)) + MEP.map(([p, x, y]) => net(p, `M${x} ${y}H${x + 1.5}`, c)).join("");
// Khoảng hở quanh cờ, kèm mảng `goc` phía ngoài cán: cờ nhấc lên thì góc thân dưới lá cờ không sót lại thành mảnh vụn.
const HO = [["can", CAN], ["v1", V1], ["v4", V4], ["m2", `M18.5 ${y1}H20V${y2}H18.5Z`], ["m3", `M20 ${y1}H21.5V${y2}H20Z`]].map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join("") + den("goc", "M14.1 48V15C14.1 13.0303 15.697 11.4333 17.6667 11.4333H48V48Z");
const DUR = 900;
export default {
  y: "Lá cờ nhổ lên khỏi mặt đất, khựng trên cao cho vải rủ xuống, rồi cắm phập một phát, bong bóng bẹp dí vì chấn động rồi vồng tròn lại, cán rung và vải phất lên theo",
  spec: spec(DUR, camCo(DUR, {
    co: { ty: "2L -.16, 215S -4.4, 285L -4.4, 385F -.24, 640L -.24, 760G -.16, 896L -.16, 898L 0", tx: "2L -.16, 215S -.5, 285L -.5, 385F -.24, 460L -.24, 560G -.46, 690G -.16, 896L -.16, 898L 0", r: "215S -7, 285L -7, 385F 0, 455O -6, 560G 1.5, 690G -1.5, 800G 0" },
    a: "120S 10, 215S 6, 285L 6, 370S -7, 385L -7, 490S 13, 590G -8, 730G 3, 850G 0",
    b: "120S 20, 215S 13, 285L 13, 370S -16, 385L -16, 500S 22, 620G -14, 760G 5, 870G 0",
    than: { sy: "215S 1.03, 285L 1.03, 385L 1.03, 465O .84, 500L .84, 640S 1.04, 770G .99, 870G 1", sx: "215S .985, 385L .985, 465O 1.05, 500L 1.05, 640S .97, 770G 1.005, 870G 1", tx: "215S -.3, 385L -.3, 465O -.4, 640S 0" },
    hep: [4, 5],
  }), { tron: true }),
  ve: veTronNe({
    khungNet: "M21.5143 10.3333C20.724 5.7897 16.7697 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6615 2.3333 12C2.3333 13.7584 2.8107 15.4027 3.6307 16.8225C4.204 17.8971 3.56 20.4388 2.3333 21.6667C4 21.7572 6.196 21.0039 7.1773 20.3692C7.8293 20.7455 8.8627 21.2441 10.216 21.5C10.7933 21.6093 11.3907 21.6667 12 21.6667C12.3389 21.6667 12.6709 21.6409 13 21.6041",
    nen: "M12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 13.7587 2.8107 15.4027 3.6307 16.8227C4.204 17.8973 3.56 20.4387 2.3333 21.6667C4 21.7573 6.196 21.004 7.1773 20.3693C7.8293 20.7453 8.8627 21.244 10.216 21.5C10.7933 21.6093 11.3907 21.6667 12 21.6667C12.6857 21.6667 13.3286 21.5943 13.974 21.4584L14 17.6667V15C14 12.975 15.6416 11.3333 17.6667 11.3333H21.5307C21.6028 11.2757 21.6424 11.1859 21.6347 11.0939C21.2212 6.138 17.0644 2.3333 12 2.3333Z",
    ho: HO, phu: (c) => (c === 1 ? mo(0.3, vai(2)) : "") + vien(c), phut: (c) => vai(c) + vien(c),
  }),
};
