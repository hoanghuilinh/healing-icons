import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { dauDoc, thanDoc, veThanDoc } from "./organize-objs.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== sort-vertical: ba dòng nằm trên băng cuộn, mũi tên hai đầu là dây kéo băng. Dòng trôi khỏi đáy thì thu về chấm rồi mọc lại ở đầu băng. =====
const HANG = 4.3333, Y = [7.6667, 12, 16.3333], THAN = { x: 6.3333, a: 3.6667, b: 20.3333, toi: 30 };
/** Mốc viết bằng số khung 60 Hz. cuon: băng cuộn mấy hàng (dương: đi xuống); ngan: [dòng 1, 2, 3] rụt bớt bao nhiêu phần lúc đang cuộn; tren, duoi: hai đỉnh mũi đi theo y; ngang: cả mũi dạt ngang. */
export const bangCuon = (dur, { cuon, ngan, tren, duoi, ngang }) => {
  const S = doc("ty", k60(cuon), dur), N = ngan.map((m) => doc("tx", k60(m), dur)), op = hienDong(dur), [a, b] = [tren, duoi].map(k60), tx = ngang && k60(ngang), W = 0.5;
  const dong = Object.fromEntries(Y.map((y, i) => {
    // Hàng thứ mấy trên băng (-0,5 đến 2,5), và độ rụt khi ra gần mép băng.
    const hang = (t) => { const r = i + S(t); return r - 3 * Math.floor((r + W) / 3); }, rut = (t) => { const r = hang(t), e = Math.max(0, -r, r - 2) / W; return Math.min(1, 1 - (1 - N[i](t)) * (1 - e ** 1.6)); };
    const moc = []; for (let t = 1; t < dur; t += 0.5) if (Math.abs(hang(t) - hang(t - 0.5)) > 1) moc.push(t - 0.25);
    const nut = [...nutCua(k60(cuon), k60(ngan[i])), ...moc.flatMap((t) => [t - 1, t + 1])];
    return ["d" + (i + 1), gon({ o: `13.6667 ${y}`, ty: gonMoc((t) => (hang(t) - i) * HANG, dur, 0.03, nut), d: gonMoc((t) => rut(t) / 1.01, dur, 0.004, nut, 0, 4), op: moc.length ? moc.map((t, j) => `${j ? "" : "0L 1, "}${+(t - 3).toFixed(2)}L 1, ${+(t - 2).toFixed(2)}L 0, ${+(t + 2).toFixed(2)}L 0, ${+(t + 3).toFixed(2)}L 1`).join(", ") : undefined })];
  }).map(([n, p]) => [n, p]));
  return spec(dur, { yen: yenNghi(dur), tl: thanDoc(dur, THAN, a, b, tx ? { tx } : {}), mt: gon({ o: "6.3333 3.6667", ty: a, tx, op }), md: gon({ o: "6.3333 20.3333", ty: b, tx, op }), ...dong }, { tron: true });
};
const dong = (c) => Y.map((y, i) => net("d" + (i + 1), `M13.6667 ${y}H${i < 2 ? 21 : 19}`, c)).join("");
const TO = "m8.9596 7.7071c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929c.3907-.3907.3907-1.0235 0-1.414l-3.3333-3.3333c-.3907-.3907-1.0235-.3907-1.414 0l-3.3333 3.3333c-.3907.3907-.3907 1.0235 0 1.414s1.0235.3907 1.414 0l1.6263-1.6263v11.8385l-1.6263-1.6263c-.3907-.3907-1.0235-.3907-1.414 0s-.3907 1.0235 0 1.414l3.3333 3.3333c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l3.3333-3.3333c.3907-.3907.3907-1.0235 0-1.414s-1.0235-.3907-1.414 0l-1.6263 1.6263V6.0807l1.6263 1.6263Z";
const ten = (yen) => yen + veThanDoc("tl", THAN, 1) + dauDoc("mt", [6.3333, 3.6667], 3.3333, -1, 1) + dauDoc("md", [6.3333, 20.3333], 3.3333, 1, 1);
const tenNet = ten(dauDoc("yen", [6.3333, 3.6667], 3.3333, -1, 1, "") + dauDoc("yen", [6.3333, 20.3333], 3.3333, 1, 1, "") + net("yen", "M6.3333 4V20")), tenTo = ten(mang("yen", TO));
export const VE = { outline: dong(2) + tenNet, "outline-duo": dong(1) + tenNet, fill: dong(2) + tenTo, "fill-duo": mo(0.4, dong(2)) + tenTo };
export default {
  y: "Băng cuộn có dây kéo: mũi tên hai đầu giật xuống, cả băng trôi xuống một hàng, dòng ngắn rớt khỏi đáy chui vòng lên đầu thành bậc thang ngắn trên dài dưới, rồi mũi tên giật ngược lên, băng cuộn trả, dòng ngắn rơi về cuối",
  spec: bangCuon(950, {
    cuon: "6S -.2, 8L -.2, 17S 1.08, 20S 1, 26L 1, 29S 1.1, 38S -.1, 46S 0",
    ngan: ["8L 0, 17S 0, 27L 0, 46S 0", "8L 0, 15S .22, 29L .22, 40S 0", "6S 0, 14S .5, 30L .5, 42S 0"],
    tren: "6S -1.3, 8L -1.3, 17S 5, 20S 4, 27L 4, 36O -1.9, 41L -1.9, 52S 0", duoi: "6S -2, 8L -2, 16O 2, 27L 2, 37S -5, 41S -4, 52S 0",
  }),
  ve: VE,
};
