import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { canh, doi, DIA } from "./arrow-rotate-anticlockwise-check.mjs";
// Vòng đứt nét: cung liền có mũi (dài 153,6 độ) và các nét đứt dài khoảng 22,5 độ, cách nhau đúng 45 độ, tổng tám ô quanh vòng.
// Góc tính theo độ, 0 ở bên phải, tăng theo chiều kim đồng hồ; bản xuôi kim đồng hồ là hình soi gương (180 trừ góc, `h` = 1).
// Nét đứt đứng tại ô: mũi tới gần thì nét trước mũi rút lại nhường chỗ, đuôi đi qua một khe thì nét được rải ra sau đuôi, nên không khung nào nét đứt
// chạm mũi hay dính cung. Bốn ô nằm dưới cung lúc nghỉ có nét phụ, chỉ hiện khi cung đi khỏi.
const R = 9.6667, RAD = Math.PI / 180, O = "12 12", so = (n) => +n.toFixed(4);
export const DUOI = 355.9, MUI = 202.3, CUNG = DUOI - MUI;
/** Tám ô [đầu gần mũi hơn, đầu gần đuôi hơn]; bốn ô đầu là nét đứt có thật lúc nghỉ, bốn ô sau nằm dưới cung. */
export const O_DUT = [[176.1, 153.7], [131.05, 108.2], [86.4, 63.6], [40.9, 18.45], [356.2, 333.8], [311.2, 288.8], [266.2, 243.8], [221.2, 198.8]];
/** Cung từ góc a tới góc b, chẻ khúc 10 độ trở xuống cho Chromium đo đúng độ dài. h: -1 ngược, 1 xuôi kim đồng hồ. */
export const cungGoc = (a, b, h = -1) => {
  const p = (x) => { const g = (h > 0 ? 180 - x : x) * RAD; return `${so(12 + R * Math.cos(g))} ${so(12 + R * Math.sin(g))}`; }, n = Math.max(1, Math.ceil(Math.abs(b - a) / 10)), quet = b > a === h < 0 ? 1 : 0;
  return `M${p(a)}` + Array.from({ length: n }, (_, i) => `A${R} ${R} 0 0 ${quet} ${p(a + ((b - a) * (i + 1)) / n)}`).join("");
};
/** Bốn style. dau: "Mcánh Lmũi Lcánh" của đầu tên; nghi: { dut: [4 nét đứt], cung } lúc nghỉ; to: cung và mũi bản tô. */
export const veDut = (h, dau, nghi, to) => {
  const dut = (c) => nghi.dut.map((d) => net("yen", d, c)).join("") + O_DUT.map(([a, b], i) => net(`dut${i}`, cungGoc(a, b, h), c, AN)).join("");
  const ten = (yen) => yen + net("cung", cungGoc(DUOI, MUI, h), 1, AN) + canh(dau, 1), ro = net("yen", nghi.cung) + net("yen", dau);
  return { outline: dut(2) + ten(ro), "outline-duo": mang("nen", DIA, 2, 'opacity=".3"') + dut(1) + ten(ro), fill: dut(2) + ten(mang("yen", to)), "fill-duo": mo(0.4, dut(2)) + ten(mang("yen", to)) };
};
/**
 * Cả lượt. mui, duoi: góc mũi và đuôi đã đi (dương là đi tới, đích 360), dãy mốc; s: cỡ cả vòng; canh: hai cánh mũi ngắn đi bao nhiêu;
 * keo: [độ, ms] nét đứt vừa rải ra bị đuôi kéo theo rồi về ô; khe: [trước mũi, sau đuôi], độ; het: lúc đổi về hình nghỉ.
 */
export const dutTheo = (dur, h, { mui, duoi, s, canh: c, keo = [3, 70, 230], khe = [24, 21], het, root }) => {
  // Mốc lấy mẫu trùng lưới 60 khung mỗi giây của máy chạy; lệch lưới thì mốc bật tắt có khi bị bỏ, nét đứt hiện mờ mất một khung.
  const M = doc("tx", mui, dur), D = doc("tx", duoi, dur), n = 2 * Math.round((dur * 60) / 1000), T = Array.from({ length: n + 1 }, (_, i) => so((dur * i) / n));
  const bot = (t) => Math.max(0, D(t) - M(t)), goc = (t) => MUI - M(t), cuoi = (t) => DUOI - M(t) - bot(t), moc = (f) => T.map((t) => `${t}L ${so(f(t))}`).join(", ");
  const op = doi(het), hien = { op: op.dong };
  const dut = O_DUT.map(([a, b], i) => {
    const L = a - b, vong = i < 4 ? 0 : 360; // ô phụ được rải ngay ở lượt đầu rồi mới gặp mũi vòng tới
    const dai = (t) => {
      const truoc = a - Math.min(a, goc(t) + vong - khe[0]), sau = Math.max(b, cuoi(t) + khe[1]) - b;
      if (i < 4 ? cuoi(t) + khe[1] < a : cuoi(t) + khe[1] < a && truoc <= 0) return { d: sau / L, con: L - sau };
      return i >= 4 && cuoi(t) + khe[1] >= a ? { d: 1, con: 0 } : { d: -truoc / L, con: L - truoc };
    };
    // Lúc ẩn nét co hẳn về phía vừa bị rút (hay về phía sắp mọc ra), không đứng lại ở độ dài cuối, để mũi đang lao tới không đụng.
    const ro = T.map((t) => (dai(t).con > 0.8 && t <= het ? 1 : 0)), d = T.map((t, k) => `${t}L ${ro[k] ? so(dai(t).d / 1.01) : ro[k + 1] && dai(T[k + 1]).d >= 0 ? 1 : i < 4 || ro.indexOf(1) < k ? -1 : 1}`);
    const o = ["0L 0", `1L ${ro[0]}`]; T.forEach((t, k) => { if (k && ro[k] !== ro[k - 1]) o.push(`${so(t - 1)}L ${ro[k - 1]}`, `${t}L ${ro[k]}`); });
    const t0 = T.find((t, k) => k && cuoi(t) + khe[1] < a && cuoi(T[k - 1]) + khe[1] >= a) ?? dur, r = i < 4 && t0 + keo[2] < dur ? { r: `${t0}L 0, ${t0 + keo[1]}O ${so(keo[0] * h)}, ${t0 + keo[2]}G 0` } : {};
    return [`dut${i}`, { o: O, s, d: d.join(", "), op: o.join(", "), ...r }];
  });
  return spec(dur, {
    ...(root ? { root: { o: O, ...root } } : {}), nen: { o: O, s }, yen: { o: O, s, op: op.yen },
    cung: { o: O, s, r: moc((t) => h * M(t)), d: moc((t) => -bot(t) / CUNG / 1.01), ...hien }, canh: { o: O, s, r: moc((t) => h * M(t)), d: c, ...hien }, ...Object.fromEntries(dut),
  }, { tron: true });
};
export const DAU = "M2.496 4.4067L3.04 8.3333L6.9653 7.7907";
export default {
  y: "Mũi tên lùi lại rút đuôi lấy đà rồi chạy trọn một vòng ngược chiều kim đồng hồ, nét đứt trước mũi rút lại nhường đường, sau đuôi từng nét được rải ra lần lượt như vệt",
  spec: dutTheo(950, -1, {
    mui: "140O -17, 625S 366, 800G 360", duoi: "150G 40, 590S 360", s: "140O .95, 560L .95, 720G 1", canh: "140O .24, 570L .24, 720O 0", het: 860,
  }),
  ve: veDut(-1, DAU, {
    dut: ["M3.332 16.2813c-.5533-1.1173-.8947-2.348-.9787-3.6373", "M8.98 21.184c-1.248-.4093-2.3733-1.06-3.328-1.8933", "M12.6013 21.6493c1.3107-.08 2.564-.4267 3.6987-.9907", "M19.3053 18.332c.8173-.9413 1.4587-2.0467 1.8653-3.272"],
    cung: "M21.6427 11.312c-.3533-5.0173-4.5347-8.9787-9.6427-8.9787-4.0413 0-7.5027 2.48-8.9467 6",
  }, "M12 1.3333c-3.3053 0-6.36 1.5493-8.356 4.072l-.1573-1.136c-.0773-.5467-.592-.9253-1.128-.8533-.548.076-.9293.5813-.8547 1.128l.544 3.9267c.0707.5.4987.8627.9893.8627.0453 0 .092-.0027.1387-.0093l3.9253-.5427c.5467-.076.9293-.5813.8547-1.128s-.5867-.9227-1.128-.8547l-1.9347.268c1.6027-2.3013 4.2387-3.7333 7.1053-3.7333 4.5293 0 8.3267 3.5347 8.644 8.0493.036.5267.476.9293.996.9293.024 0 .048 0 .072-.0027.5507-.0387.9667-.5173.9267-1.068-.3907-5.556-5.064-9.908-10.6387-9.908Z"),
};
