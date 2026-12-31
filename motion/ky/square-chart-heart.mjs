import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// ---- Ô biểu đồ (khung vuông hở góc trên phải, ba cột bên trong), dùng chung cho square-chart-<dấu> ở góc trên phải:
// bookmark, heart, lock, minus, pen, plus, search, settings. Cả tám icon cùng một ô, chỉ khác chỗ đứng ngang (x) và góc khuyết. ----
// Cách dùng, với O = { x, tren, phai }:
//   spec(DUR, { ...bieuDo(DUR, { ...O, cham: 210, cao: [-2.6, -3.6, -1.7], tre: [60, 30, 0], nghieng: -3 }), dau: {...} }, { tron: true })
//   ve: veChart({ ...O, khuyet, khuyetT, khuyetD, ho, hoT }, (mau, style) => hình dấu)
// Tên bộ phận đã dùng, dấu đừng đặt trùng: khung, kt, kp, kt2, kp2, cot, c1, c2, c3.
// Mẫu: heart (cả ba cột giật theo nhịp), bookmark (cùng bị kéo xuống một mức rồi mọc lại lần lượt), lock (mỗi cột một nhịp riêng), minus (hạ dần thành bậc thang).
const DAY = 17, COT = [[6.3333, 5.6667], [10.6667, 8.6667], [15, 2.6667]], DAI = 11, r4 = (n) => +n.toFixed(4);
const moc = (ds) => ds.map(([t, e, v]) => `${r4(t)}${e} ${r4(v)}`).join(", "), doi = (s, f) => s.replace(/([OGFPSL]?) (-?[\d.]+)(?=\s*(,|$))/g, (_, e, v) => `${e} ${r4(f(+v))}`);
/** Nhịp mặc định: [số ms sau lúc chạm, đường cong, giá trị]; 1 là hết cỡ, số âm là quá đà về phía kia. */
const NHIP = [[100, "O", 1], [280, "G", -0.25], [400, "G", 0]];
/** Ô biểu đồ phản ứng với dấu, trả về các bộ phận cho spec.
 * cham: ms lúc dấu chạm; trước đó khung và cột không nhúc nhích.
 * cao: ba cột (trái, giữa, phải) dài thêm mấy đơn vị khi nhịp bằng 1, âm là hạ xuống. Lúc nghỉ ba cột dài 5,67, 8,67 và 2,67; cột tự dừng ở 0,4, không bao giờ mất.
 *   Đỉnh cột còn cách khung 2 ở cột giữa (đừng dài thêm quá 1,1), 5 ở cột trái; cột phải đừng dài thêm quá 0,6 vì ngay trên nó là khoảng hở quanh dấu.
 * tre: mỗi cột trễ mấy ms sau cham (thứ tự các cột). nhip: thay NHIP, chung cho ba cột, hoặc [nhịp trái, nhịp giữa, nhịp phải].
 * nghieng: độ, quanh điểm `quanh` (mặc định là tâm góc bo dưới trái, nên góc đó không trồi ra ngoài); keo: [ngang, dọc] cả ô dời đi; nhipK, treK: nhịp và độ trễ của khung.
 * khung: thêm track cho khung viết như trong spec (ms tính từ đầu lượt), đè lên các track trên.
 * rut: { tren, phai } dãy mốc như trong spec, đơn vị khung 24: hai đầu nét khung thu lại nhường chỗ cho dấu (hai bản Outline). Bắt đầu cùng lúc hoặc trước khi dấu tới;
 *   nhiều nhất là tren - x - 6 và 17,3 - phai. */
export const bieuDo = (dur, { x = 0, tren, phai, cham = 0, cao = [0, 0, 0], tre = [0, 0, 0], nhip = NHIP, nghieng = 0, keo = [0, 0], quanh = `${r4(5 + x)} 18.3333`, nhipK = NHIP, treK = 0, khung = {}, rut = {} }) => {
  const theo = (T, k, n, f = (v) => v) => moc([[T, "L", f(0)], ...n.map(([t, e, v]) => [T + t, e, f(v * k)])]), up = "khung", o = `${r4(12 + x)} 12`, rieng = typeof nhip[0][0] !== "number";
  const thu = (s, dai) => (s ? { d: doi(s, (v) => v / dai / 1.01) } : {}), op = (a, b) => `0L ${a}, 1L ${b}, ${dur - 1.4}L ${b}, ${dur - 0.7}L ${a}`;
  return {
    khung: { o: quanh, ...(nghieng ? { r: theo(cham + treK, nghieng, nhipK) } : {}), ...(keo[0] ? { tx: theo(cham + treK, keo[0], nhipK) } : {}), ...(keo[1] ? { ty: theo(cham + treK, keo[1], nhipK) } : {}), ...khung },
    kt: { o, up, ...thu(rut.tren, tren - x - 6) }, kp: { o, up, ...thu(rut.phai, 17.3 - phai) },
    kt2: { o, up, ...(rut.tren ? { tx: doi(rut.tren, (v) => -v) } : {}) }, kp2: { o, up, ...(rut.phai ? { ty: rut.phai } : {}) },
    cot: { o, up, op: op(1, 0) },
    ...Object.fromEntries(COT.map(([, dai], i) => {
      const d = (v) => (1 - Math.max(0.4, dai + v) / DAI) / 1.01;
      return [`c${i + 1}`, { o, up, op: op(0, 1), d: `0L ${r4(d(0))}, ` + theo(cham + tre[i], cao[i], rieng ? nhip[i] : nhip, d) }];
    })),
  };
};
/** Bốn style. x: ô đứng lệch ngang bao nhiêu so với square-chart-heart; tren, phai: hai đầu nét khung ở bản Outline (hoành độ đầu trên, tung độ đầu phải);
 * khuyet, khuyetT, khuyetD: góc khuyết vốn có của khung ở Outline Duo, Fill, Fill Duo, gắn với khung (đường kín, trùm ra ngoài mép trên và mép phải); bỏ trống khi khoảng hở đi theo dấu đã đúng bằng góc khuyết (minus);
 * ho, hoT, hoD: khoảng hở đi theo dấu ở ba style đó (các hình đen trong mặt nạ), để hẹp hơn góc khuyết khoảng 0,2 cho hình nghỉ không lệch.
 * dau(c, s): hình dấu, c là màu, s là style. */
export const veChart = ({ x = 0, tren, phai, khuyet, khuyetT, khuyetD = khuyetT, ho = "", hoT = ho, hoD = hoT }, dau) => {
  const n = r4, L = 2.3333 + x, R = 19 + x, o = (a, y, r) => `M${n(L - a + r)} ${n(y)}H${n(R + a - r)}a${r} ${r} 0 0 1 ${r} ${r}V${n(21 + a - r)}a${r} ${r} 0 0 1-${r} ${r}H${n(L - a + r)}a${r} ${r} 0 0 1-${r}-${r}V${n(y + r)}a${r} ${r} 0 0 1 ${r}-${r}Z`;
  const TO = o(1, 3.3333, 3.6667), LONG = o(0, 4.3333, 2.6667);
  const cot = (f) => COT.map(([a, d], i) => f("cot", `M${n(a + x)} ${DAY}V${n(DAY - d)}`) + f(`c${i + 1}`, `M${n(a + x)} ${DAY}V${DAY - DAI}`, 1)).join("");
  const cotNet = cot((p, d, an) => net(p, d, 1, an ? AN : "")), cotDen = cot((p, d, an) => netDen(p, d, 2, an ? AN : ""));
  // Nét khung: thân liền, hai đoạn cuối là hai nét thẳng riêng để thu ngắn được mà không hụt.
  const vien = net("khung", `M${n(R)} 17V18.3333C${n(R)} 19.8067 ${n(R - 1.1933)} 21 ${n(R - 2.6667)} 21H${n(L + 2.6667)}C${n(L + 1.1934)} 21 ${n(L)} 19.8067 ${n(L)} 18.3333V7C${n(L)} 5.5267 ${n(L + 1.1934)} 4.3333 ${n(L + 2.6667)} 4.3333H${n(L + 4)}`) + net("kt", `M${n(x + 6)} 4.3333H${tren}`) + net("kp", `M${n(R)} 17.3V${phai}`);
  const ku = (d) => (d ? den("khung", d) : "");
  // Outline Duo: nền ở chỗ nét khung vừa thu lại cũng cắt theo, để không thò mẩu nhạt không viền.
  const vat = den("kt2", `M${n(tren + 0.4)} -12V5.4H36V-12Z`) + den("kp2", `M${n(R - 1.1)} ${n(phai - 0.4)}H36V-12H${n(R - 1.1)}Z`);
  return {
    outline: vien + cotNet + dau(2, "outline"),
    "outline-duo": khoet(ku(khuyet) + ho + vat, mang("khung", LONG, 2, 'opacity=".3"'), "n") + vien + cotNet + dau(1, "outline-duo"),
    fill: khoet(ku(khuyetT) + hoT + cotDen, mang("khung", TO), "n") + dau(2, "fill"),
    "fill-duo": khoet(ku(khuyetD) + hoD, mang("khung", TO, 2, 'opacity=".4"'), "n") + cotNet + dau(1, "fill-duo"),
  };
};

// ---- square-chart-heart ----
const TIM = "M18.3747 8.596C18.5587 8.6907 18.7733 8.6907 18.9573 8.596C19.9293 8.0973 22.9987 6.2893 22.9987 3.3507C23.004 2.06 21.944 1.008 20.6293 1C19.8387 1.0093 19.104 1.4013 18.6653 2.048C18.2267 1.4027 17.4907 1.0107 16.7013 1C15.388 1.008 14.328 2.0587 14.332 3.3507C14.332 6.2907 17.4027 8.0973 18.3733 8.596Z";
const TIMT = "M18.3081 9.5775C18.5345 9.6964 18.7989 9.6964 19.0253 9.5775C20.2216 8.9488 24 6.6695 24 2.9632C24.0059 1.3355 22.7017 .0099 21.0845 0C20.1116 .0125 19.2072 .5067 18.6667 1.3209C18.1261 .5067 17.2217 .0125 16.2488 0C14.6316 .0099 13.3275 1.3355 13.3333 2.9632C13.3333 6.6695 17.1119 8.9487 18.3081 9.5775Z";
const HO = (d, w) => den("dau", d, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`);
export const O = { x: 0, tren: 10.3935, phai: 12.6673 };
const DUR = 900, T = 205;
export default {
  y: "Tim bóp vặn lại rồi đập thình một nhịp mạnh, một nhịp nhẹ, ba cột biểu đồ giật thụt xuống rồi vọt lên theo đúng hai nhịp ấy, khung bị hích ngả ra",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: T, cao: [-3, -4.2, -1.9], tre: [44, 0, 12], nhip: [[95, "O", 1], [240, "G", -0.25], [345, "O", 0.4], [500, "G", 0]],
      nghieng: -3.4, nhipK: [[105, "O", 1], [260, "G", -0.2], [350, "O", 0.3], [500, "G", 0]], rut: { tren: "160L 0, 260O 1.5, 330L 1.5, 520G 0", phai: "160L 0, 260O 1.4, 330L 1.4, 520G 0" },
    }),
    // Tim chạm mép trên và mép phải: lúc động giữ lùi vào 0,16.
    dau: {
      o: "18.6667 8.6667", sx: "150O .88, 180L .88, 310O 1.15, 440G .94, 550O 1.05, 720G 1", sy: "150O .8, 180L .8, 310O 1.15, 440G .92, 550O 1.05, 720G 1", r: "150O 8, 180L 8, 310O -5, 440G 1, 550O -1, 700G 0",
      tx: "2L -.16, 180L -.16, 310O -.68, 440G -.16, 550O -.45, 720G -.16, 898.6L -.16, 899.3L 0", ty: "2L .16, 180L .16, 310O 1.7, 440G .3, 550O .62, 720G .16, 898.6L .16, 899.3L 0",
    },
  }, { tron: true }),
  ve: veChart({
    ...O, ho: HO(TIM, 5.6), hoT: HO(TIMT, 3.6),
    khuyet: "M11.3608 4.3347C11.3888 5.1093 12.1827 7.4653 13.952 9.1053C16.9187 11.716 18.176 11.7885 18.9907 11.7099H30V0H11.3608Z",
    khuyetT: "M11.3425 3.3333C11.461 5.7283 12.7138 7.5746 13.9468 8.8273C15.2451 10.1465 16.6904 10.9866 17.3776 11.3478C18.1863 11.7727 19.1469 11.7727 19.9557 11.3479L20 11.3245H30V0H11.3425Z",
  }, (c, s) => (/fill/.test(s) ? mang("dau", TIMT, c) : (c === 1 ? mang("dau", TIM, 2, 'opacity=".3"') : "") + net("dau", TIM, c))),
};
