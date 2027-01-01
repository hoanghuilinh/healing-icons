import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./circle-open-arrow-down-left.mjs";
import { nhe } from "./dollar-value-down.mjs";
// Viền là bốn cung mọc từ hai điểm xa mũi tên nhất, đầu cung tự rút để giữ khe với mũi tên như lúc nghỉ, nên đồng tiền dời tới đâu cũng không đâm vào tên.
// Khoảng hở quanh mũi tên ở các bản tô là vành 2 đi theo chính mũi tên, lúc động bóp lại `bop` lần quanh giữa mũi tên để nhường chỗ cho dấu đô (còn hở ít nhất 1).
const O = "12 12", RAD = Math.PI / 180, R = 9.6667, so = (n) => +n.toFixed(4);
const TA = [4.3333, 4.3333], TB = [19.6667, 19.6667];
const DUONG = [[[1.3333, 4.3333], [7.6667, 4.3333]], [[4.3333, 7.6667], [1, 4.3333]]]; // thân và ngạnh trong của tên trái; tên phải là ảnh qua tâm
const diem = (a) => [12 + R * Math.cos(a * RAD), 12 + R * Math.sin(a * RAD)];
const xaDoan = ([x, y], [[a, b], [c, d]]) => { const u = c - a, v = d - b, k = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); return Math.hypot(x - a - u * k, y - b - v * k); };
// Bốn cung: góc bắt đầu, chiều, lúc nghỉ dài bao nhiêu độ, gặp tên nào (0 trái, 1 phải).
const CUNG = [["g1", 135, 1, 50.0297, 0], ["g2", 135, -1, 50.0297, 1], ["g3", -45, -1, 50.0297, 0], ["g4", -45, 1, 50.0297, 1]], TOI = 80;
/** tien: đồng tiền dời ngang; lan: dấu đô lăn theo (độ, dương khi lăn sang phải); a, b: mũi tên trái, phải dời ngang; bop: khoảng hở quanh mũi tên (nghỉ 1). */
export const giangTien = (dur, moc) => {
  const f = (k, n = 0) => (moc[k] ? doc(n ? "s" : "tx", moc[k], dur) : () => n), tien = f("tien"), lan = f("lan"), a = f("a"), b = f("b"), bop = f("bop", 1), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2];
  const ten = (g) => khung(dur, O, undefined, (t) => ({ tx: g(t) })), ho = (g, [x, y]) => khung(dur, `${x} ${y}`, undefined, (t) => ({ tx: g(t), s: bop(t) })), dong = ten(tien);
  const KHE = Math.min(...DUONG.map((d) => xaDoan(diem(185.0297), d))), hep = (t) => KHE - 6 * (1 - bop(t)); // vành hở bóp lại thì đầu viền mọc theo cho kín mép nền
  const cung = ([, g0, h, , ben]) => {
    const xa = (t, g) => { const [x, y] = diem(g0 + h * g), p = ben ? [24 - (x + tien(t) - b(t)), 24 - y] : [x + tien(t) - a(t), y]; return Math.min(...DUONG.map((d) => xaDoan(p, d))); };
    return { ...khung(dur, O, undefined, (t) => { let l = 0; while (l < TOI - 1 && xa(t, l + 0.5) > hep(t)) l += 0.5; let u = l + 0.5; for (let i = 0; i < 14; i++) { const m = (l + u) / 2; if (xa(t, m) > hep(t)) l = m; else u = m; } return { tx: tien(t), d: (1 - l / TOI) / 1.01 }; }, DOI), op: op.dong };
  };
  return nhe(gon({
    a: ten(a), b: ten(b), ha: ho(a, TA), hb: ho(b, TB), dong, do: khung(dur, O, undefined, (t) => ({ tx: tien(t), r: lan(t) })), yen: { ...dong, op: op.yen }, mat: { ...dong, op: op.dong },
    ...Object.fromEntries(CUNG.map((c) => [c[0], cung(c)])),
  }));
};
const vien = CUNG.map(([n, g, h]) => net(n, `M${diem(g).map(so).join(" ")}` + Array.from({ length: 8 }, (_, i) => `A${R} ${R} 0 0 ${h > 0 ? 1 : 0} ${diem(g + h * 10 * (i + 1)).map(so).join(" ")}`).join(""), 1, AN)).join("");
const DO = "m14.3333 8.3335h-3.1669c-1.0124 0-1.8331.8207-1.8331 1.8331s.8207 1.8336 1.8331 1.8336h1.6671c1.0124 0 1.8331.8207 1.8331 1.8331s-.8207 1.8332-1.8331 1.8332h-3.1669m2.3333-8.6665v1.3336m0 8.6664v-1.3333";
const DOT = "m13 16.6621v.3379c0 .5521-.4479 1-1 1s-1-.4479-1-1v-.3333h-1.3333c-.5521 0-1-.4479-1-1s.4479-1 1-1h3.1667c.4596 0 .8333-.3737.8333-.8333s-.3737-.8333-.8333-.8333h-1.6667c-1.5625 0-2.8333-1.2708-2.8333-2.8333 0-1.5065 1.1816-2.7421 2.6667-2.8288v-.3379c0-.5521.4479-1 1-1s1 .4479 1 1v.3333h1.3333c.5521 0 1 .4479 1 1s-.4479 1-1 1h-3.1667c-.4596 0-.8333.3737-.8333.8333s.3737.8333.8333.8333h1.6667c1.5625 0 2.8333 1.2708 2.8333 2.8333 0 1.5065-1.1816 2.7421-2.6667 2.8288Z";
const A = "M4.3333 7.6667 1 4.3333 4.3333 1M1.3333 4.3333H7.6667", B = "M19.6667 16.3333 23 19.6667 19.6667 23M22.6667 19.6667H16.3333";
const V1 = "m2.37 11.1524c-.0243.2793-.0367.562-.0367.8476 0 5.3385 4.3279 9.6667 9.6667 9.6667.2891 0 .5737-.0183.8564-.0433", V2 = "m21.6231 12.8639c.0253-.2852.0436-.5723.0436-.8639 0-5.3385-4.3279-9.6667-9.6667-9.6667-.2871 0-.5713.0125-.8521.0371";
const NEN = "m12 2.3333c-.6684 0-1.7889.3989-1.7197.5209.244.4301.3864.9497.3864 1.4791 0 1.6543-1.3464 3-3 3h-.3516c.0117.11.0183.2213.0183.3333 0 .8015-.3125 1.5547-.8789 2.1211-.5664.5671-1.3203.8789-2.1211.8789-.4963 0-1.0692-.124-1.4941-.3529-.1416-.0763-.5059 1.018-.5059 1.6863 0 5.3385 4.328 9.6667 9.6667 9.6667.6684 0 1.8063-.4001 1.7429-.5079-.2577-.4393-.4096-.9465-.4096-1.4921 0-1.6543 1.3464-3 3-3h.3516c-.0117-.11-.0183-.2213-.0183-.3333 0-.8015.3125-1.5547.8789-2.1211.5664-.5671 1.3203-.8789 2.1211-.8789.5188 0 1.0139.1373 1.4532.3864.1211.0687.5468-1.0515.5468-1.7197 0-5.3385-4.328-9.6667-9.6667-9.6667Z", DIA = "m12 1.3333c-.9927 0-1.95.1465-2.8625.4017.908.5163 1.5292 1.4811 1.5292 2.5983 0 1.6543-1.3464 3-3 3h-.3516c.0117.11.0183.2213.0183.3333 0 .8015-.3125 1.5547-.8789 2.1211-.5664.5671-1.3203.8789-2.1211.8789s-1.5547-.3119-2.1211-.8789l-.5128-.5127c-.2309.8715-.3661 1.7816-.3661 2.7249 0 5.8815 4.7852 10.6667 10.6667 10.6667.9925 0 1.9499-.1465 2.8623-.4017-.9081-.5163-1.5289-1.4811-1.5289-2.5983 0-1.6543 1.3457-3 3-3h.3516c-.0124-.11-.0183-.2213-.0183-.3333 0-.8015.3119-1.5547.8789-2.1211.5664-.5671 1.3196-.8789 2.1211-.8789s1.5547.3119 2.1211.8789l.5128.5127c.2309-.8715.3661-1.7816.3661-2.7249 0-5.8815-4.7852-10.6667-10.6667-10.6667Z", tron = (r) => `M${12 - r} 12A${r} ${r} 0 0 1 ${12 + r} 12A${r} ${r} 0 0 1 ${12 - r} 12Z`;
const ho = (k) => netDen(`${k}a`, A, 6) + netDen(`${k}b`, B, 6); // "n" là vành hở lúc nghỉ, "h" là vành bóp lại lúc động
const mat = (goc, r, c, id, k = "") => mang("yen", goc, c) + khoet(ho(k), mang("mat", tron(r), c, AN), id);
const DUR = 900;
export default {
  y: "Hai mũi tên giằng nhau đồng tiền: mũi trái chùng dây rồi giật, đồng tiền lăn sang trái lôi theo mũi phải, mũi phải ghì lại giật mạnh hơn, đồng tiền lăn nghiêng hẳn sang phải kéo tuột mũi trái vào, rồi dây cân và đồng tiền đứng thẳng",
  spec: spec(DUR, giangTien(DUR, {
    a: "90S 1.1, 180F .15, 300L .15, 450F 2.2, 545L 2.2, 700G .15, 898L .15, 899L 0", b: "90S -.15, 120L -.15, 225F -1.7, 265L -1.7, 375F -.15, 898L -.15, 899L 0",
    tien: "100L 0, 205F -1.05, 265L -1.05, 425F 1, 480O 1.15, 535L 1.15, 715G -.3, 850G 0", lan: "100L 0, 215F -10, 265L -10, 430F 22, 495O 30, 540L 30, 735G -5, 870G 0",
    bop: "0L 1, 120G .83, 600L .83, 800G 1",
  }), { tron: true }),
  ve: {
    outline: net("yen", V1) + net("yen", V2) + vien + net("do", DO, 2) + net("a", A, 2) + net("b", B, 2),
    "outline-duo": mo(0.3, mat(NEN, 9.6667, 2, "n", "h")) + net("yen", V1) + net("yen", V2) + vien + net("do", DO) + net("a", A) + net("b", B),
    fill: khoet(den("do", DOT), mat(DIA, 10.6667, 1, "f", "h"), "d") + net("a", A, 2) + net("b", B, 2),
    "fill-duo": mo(0.4, mat(DIA, 10.6667, 2, "f", "h")) + mang("do", DOT) + net("a", A) + net("b", B),
  },
};
