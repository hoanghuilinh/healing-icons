import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const DIA = "M9 6.5C12.452 6.5 15.25 5.493 15.25 4.25C15.25 3.007 12.452 2 9 2C5.548 2 2.75 3.007 2.75 4.25C2.75 5.493 5.548 6.5 9 6.5Z";
const DIAT = "M4.32656 1.9532C5.55849 1.50975 7.21089 1.25 9 1.25C10.7891 1.25 12.4415 1.50975 13.6734 1.9532C14.2862 2.17378 14.8351 2.45405 15.245 2.80293C15.6519 3.14928 16 3.6354 16 4.25C16 4.8646 15.6519 5.35072 15.245 5.69707C14.8351 6.04595 14.2862 6.32622 13.6734 6.5468C12.4415 6.99025 10.7891 7.25 9 7.25C7.21089 7.25 5.55849 6.99025 4.32656 6.5468C3.71378 6.32622 3.1649 6.04595 2.75502 5.69707C2.34812 5.35072 2 4.8646 2 4.25C2 3.6354 2.34812 3.14928 2.75502 2.80293C3.1649 2.45405 3.71378 2.17378 4.32656 1.9532Z";
const KHOI = "M2.75 3.5C2.33579 3.5 2 3.83579 2 4.25V8.5C2 8.92749 2.22718 9.30746 2.5867 9.62993C2.94759 9.95364 3.4632 10.2399 4.09183 10.4784C5.35093 10.9559 7.08613 11.25 9 11.25C10.9139 11.25 12.6491 10.9559 13.9082 10.4784C14.5368 10.2399 15.0524 9.95364 15.4133 9.62993C15.7728 9.30746 16 8.92749 16 8.5V4.25C16 3.83579 15.6642 3.5 15.25 3.5H2.75Z";
/** Khối mờ dưới của Fill Duo. KHOI_DAY: đủ hai bên; mặc định của `tru` chỉ lấy nửa trái, cắt ở x = 11 (nằm trong lỗ của dấu). */
export const KHOI_DAY = "M16 11.4631C16 11.3008 15.8154 11.204 15.6767 11.2883C15.2916 11.5221 14.8709 11.7175 14.4402 11.8809C12.9714 12.438 11.0477 12.75 9 12.75C6.95227 12.75 5.02858 12.438 3.55984 11.8809C3.12912 11.7175 2.70837 11.5221 2.32335 11.2883C2.18463 11.204 2 11.3008 2 11.4631V13.75C2 14.3646 2.34809 14.8507 2.75498 15.1971C3.16484 15.546 3.71371 15.8262 4.32648 16.0468C5.55839 16.4903 7.21079 16.75 9 16.75C10.7892 16.75 12.4416 16.4903 13.6735 16.0468C14.2863 15.8262 14.8352 15.546 15.245 15.1971C15.6519 14.8507 16 14.3646 16 13.75V11.4631Z";
const KHOI_TRAI = "M11 12.65C10.35 12.717 9.68 12.75 9 12.75C6.95227 12.75 5.02858 12.438 3.55984 11.8809C3.12912 11.7175 2.70837 11.5221 2.32335 11.2883C2.18463 11.204 2 11.3008 2 11.4631V13.75C2 14.3646 2.34809 14.8507 2.75498 15.1971C3.16484 15.546 3.71371 15.8262 4.32648 16.0468C5.55839 16.4903 7.21079 16.75 9 16.75C9.68 16.75 10.35 16.7125 11 16.641Z";
/** Trụ dữ liệu ba tầng và dấu ở bốn style (họ database-*).
 * Bộ phận: "day" vành dưới, "giua" vành giữa, "dia" mặt đĩa trên (kéo theo thành phải), "thanh" thành trái nối ba tầng, "khoi1" và "khoi2" hai khối mờ trên và dưới của Fill Duo.
 * giua, day: nét vành từ thành trái tới chỗ hở của dấu; phai: thành phải dừng ở y nào (không có thì bỏ); ho: lỗ đi theo dấu, chỉ dùng cho khối mờ Fill Duo; khoi2: khối dưới khác mặc định; dau(màu, style). */
export const tru = ({ giua, day, phai, ho, khoi2 = KHOI_TRAI }, dau) => {
  // Thành trái đầu phẳng: đầu tròn của vành và mặt đĩa đã che chỗ nối, nên lúc nghỉ không chồng nét.
  const than = net("day", day) + net("giua", giua) + `<path data-part="thanh" fill="none" stroke="currentColor" stroke-width="1.5" d="M2.75 4.25V13.75"/>` + (phai ? net("dia", `M15.25 ${phai}V4.25`) : "");
  return {
    outline: than + net("dia", DIA) + dau(2, "outline"),
    "outline-duo": mang("dia", DIA, 2, 'opacity=".3"') + than + net("dia", DIA) + dau(1, "outline-duo"),
    fill: than + mang("dia", DIAT) + dau(2, "fill"),
    "fill-duo": khoet(ho, mang("khoi1", KHOI, 2, 'opacity=".4"') + mang("khoi2", khoi2, 2, 'opacity=".4"'), "h") + mang("dia", DIAT) + dau(1, "fill-duo"),
  };
};
// Giá trị của một track ở lúc t.
const tai = (tr, t) => {
  let i = tr.findIndex((k) => k[0] > t); if (i < 0) return tr.at(-1)[1];
  const [a, u, c] = tr[i - 1], [b, v] = tr[i], x = (t - a) / (b - a); if (!c) return u + (v - u) * x;
  const [x1, y1, x2, y2] = c.split(",").map(Number), B = (p, q, s) => 3 * p * s * (1 - s) ** 2 + 3 * q * s * s * (1 - s) + s ** 3;
  let lo = 0, hi = 1; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (B(x1, x2, m) < x) lo = m; else hi = m; }
  return u + (v - u) * B(y1, y2, lo);
};
/** Ghép ba đường đi dọc của ba tầng (chuỗi mốc như track) thành các bộ phận của trụ; thành trái và khối mờ tự dài ngắn theo để nét không rời. */
export const batTang = (dur, day, giua, dia, them = {}) => {
  const T = [day, giua, dia].map((s) => track("ty", s, dur)), moc = [...new Set([...T.flatMap((x) => x.map((k) => k[0])), ...Array.from({ length: Math.floor(dur / 12) }, (_, i) => i * 12)])].filter((t) => t > 0 && t <= dur).sort((a, b) => a - b);
  const noi = (f) => { const v = moc.map((t) => [t, f(...T.map((x) => tai(x, t))).toFixed(4)]); return v.filter(([, x], i) => i === 0 || i === v.length - 1 || x !== v[i - 1][1] || x !== v[i + 1][1]).map(([t, x]) => `${t}L ${x}`).join(", "); };
  return {
    day: { o: "2.75 13.75", ty: day, ...them.day }, giua: { o: "2.75 9", ty: giua, ...them.giua }, dia: { o: "9 4.25", ty: dia },
    thanh: { o: "2.75 13.75", ty: noi((a) => a), sy: noi((a, b, c) => (9.5 + a - c) / 9.5) },
    khoi1: { o: "9 11.25", ty: noi((a, b) => b), sy: noi((a, b, c) => (7 + b - c) / 7) }, khoi2: { o: "9 16.75", ty: noi((a) => a), sy: noi((a, b) => (5 + a - b) / 5) },
  };
};
/** Sóng dâng: dấu hích lúc T thì vành dưới, vành giữa, mặt đĩa nhấc lên lần lượt (cao: mỗi tầng bao nhiêu), rồi đặt xuống lần lượt; hai tầng trên lún quá `qua` rồi yên. T đã gồm độ trễ sau lúc dấu bung. */
export const songTru = (dur, T, { cao = [1.6, 1.45, 1], tre = 40, len = 120, giu = 15, roi = 125, qua = 0.5, lang = 130 } = {}, them = {}) => {
  const s = [0, 1, 2].map((k) => { const a = T + k * tre, b = a + len, c = b + giu, d = c + roi; return `${a}L 0, ${b}S ${-cao[k]}, ${c}L ${-cao[k]}, ${d}F 0` + (k ? `, ${d + 45}O ${(qua * k) / 2}, ${d + 45 + lang}G 0` : ""); });
  return batTang(dur, ...s, them);
};
/** Dấu tròn bán kính 4 ở (14, 14): dùng cho check và dấu tròn khác cùng chỗ. */
export const TRON = {
  giua: "M2.75 9C2.75 10.1693 5.226 11.1297 8.3933 11.2395", day: "M2.75 13.75C2.75 14.8792 5.059 15.8136 8.0698 15.9753", phai: 7.87561,
  ho: den("dau", "M14 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"),
};
const DAU = "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8", TICH = "M12.25 14L13.5 15.25L15.75 12.75", DUR = 900;
// Dấu chạm mép 18 cả phải lẫn dưới: quá đà bằng xoay và nhấc, không phình to, như box-check. Giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật lên vẽ vụt nét tích ra, hích góc trụ làm sóng truyền từ đáy lên: vành dưới, vành giữa rồi mặt đĩa nhấc lên và đặt xuống lần lượt",
  spec: spec(DUR, {
    dau: { o: "14 14", s: "150O .84, 190G .84, 400O .97, 460G .97, 640G .98, 780G 1", r: "150O -20, 190G -20, 400O 10, 460G 10, 640G -1, 780G 0", tx: "2L -.12, 898.6L -.12, 899.3L 0", ty: "2L -.12, 150O .45, 190G .45, 400O -.4, 460G -.4, 640G -.12, 898.6L -.12, 899.3L 0" },
    tich: { o: "14 14", up: "dau", d: "150O .2, 190G .2, 400G 0" },
    ...songTru(DUR, 245),
  }, { tron: true }),
  ve: tru(TRON, (c) => khoet(netDen("tich", TICH), mang("dau", DAU, c), "t")),
};
