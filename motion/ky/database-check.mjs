import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const DIA = "M12 8.6667C16.6027 8.6667 20.3333 7.324 20.3333 5.6667C20.3333 4.0093 16.6027 2.6667 12 2.6667C7.3973 2.6667 3.6667 4.0093 3.6667 5.6667C3.6667 7.324 7.3973 8.6667 12 8.6667Z";
const DIAT = "M5.7687 2.6043C7.4113 2.013 9.6145 1.6667 12 1.6667C14.3855 1.6667 16.5887 2.013 18.2312 2.6043C19.0483 2.8984 19.7801 3.2721 20.3267 3.7372C20.8692 4.199 21.3333 4.8472 21.3333 5.6667C21.3333 6.4861 20.8692 7.1343 20.3267 7.5961C19.7801 8.0613 19.0483 8.435 18.2312 8.7291C16.5887 9.3203 14.3855 9.6667 12 9.6667C9.6145 9.6667 7.4113 9.3203 5.7687 8.7291C4.9517 8.435 4.2199 8.0613 3.6734 7.5961C3.1308 7.1343 2.6667 6.4861 2.6667 5.6667C2.6667 4.8472 3.1308 4.199 3.6734 3.7372C4.2199 3.2721 4.9517 2.8984 5.7687 2.6043Z";
const KHOI = "M3.6667 4.6667C3.1144 4.6667 2.6667 5.1144 2.6667 5.6667V11.3333C2.6667 11.9033 2.9696 12.4099 3.4489 12.8399C3.9301 13.2715 4.6176 13.6532 5.4558 13.9712C7.1346 14.6079 9.4482 15 12 15C14.5519 15 16.8655 14.6079 18.5443 13.9712C19.3824 13.6532 20.0699 13.2715 20.5511 12.8399C21.0304 12.4099 21.3333 11.9033 21.3333 11.3333V5.6667C21.3333 5.1144 20.8856 4.6667 20.3333 4.6667H3.6667Z";
/** Khối mờ dưới của Fill Duo. KHOI_DAY: đủ hai bên; mặc định của `tru` chỉ lấy nửa trái, cắt ở x = 11 (nằm trong lỗ của dấu). */
export const KHOI_DAY = "M21.3333 15.2841C21.3333 15.0677 21.0872 14.9387 20.9023 15.0511C20.3888 15.3628 19.8279 15.6233 19.2536 15.8412C17.2952 16.584 14.7303 17 12 17C9.2697 17 6.7048 16.584 4.7465 15.8412C4.1722 15.6233 3.6112 15.3628 3.0978 15.0511C2.9128 14.9387 2.6667 15.0677 2.6667 15.2841V18.3333C2.6667 19.1528 3.1308 19.8009 3.6733 20.2628C4.2198 20.728 4.9516 21.1016 5.7686 21.3957C7.4112 21.9871 9.6144 22.3333 12 22.3333C14.3856 22.3333 16.5888 21.9871 18.2313 21.3957C19.0484 21.1016 19.7803 20.728 20.3267 20.2628C20.8692 19.8009 21.3333 19.1528 21.3333 18.3333V15.2841Z";
const KHOI_TRAI = "M14.6667 16.8667C13.8 16.956 12.9067 17 12 17C9.2697 17 6.7048 16.584 4.7465 15.8412C4.1722 15.6233 3.6112 15.3628 3.0978 15.0511C2.9128 14.9387 2.6667 15.0677 2.6667 15.2841V18.3333C2.6667 19.1528 3.1308 19.8009 3.6733 20.2628C4.2198 20.728 4.9516 21.1016 5.7686 21.3957C7.4112 21.9871 9.6144 22.3333 12 22.3333C12.9067 22.3333 13.8 22.2833 14.6667 22.188Z";
/** Trụ dữ liệu ba tầng và dấu ở bốn style (họ database-*).
 * Bộ phận: "day" vành dưới, "giua" vành giữa, "dia" mặt đĩa trên (kéo theo thành phải), "thanh" thành trái nối ba tầng, "khoi1" và "khoi2" hai khối mờ trên và dưới của Fill Duo.
 * giua, day: nét vành từ thành trái tới chỗ hở của dấu; phai: thành phải dừng ở y nào (không có thì bỏ); ho: lỗ đi theo dấu, chỉ dùng cho khối mờ Fill Duo; khoi2: khối dưới khác mặc định; dau(màu, style). */
export const tru = ({ giua, day, phai, ho, khoi2 = KHOI_TRAI }, dau) => {
  // Thành trái đầu phẳng: đầu tròn của vành và mặt đĩa đã che chỗ nối, nên lúc nghỉ không chồng nét.
  const than = net("day", day) + net("giua", giua) + `<path data-part="thanh" fill="none" stroke="currentColor" stroke-width="2" d="M3.6667 5.6667V18.3333"/>` + (phai ? net("dia", `M20.3333 ${phai}V5.6667`) : "");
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
    day: { o: "3.6667 18.3333", ty: day, ...them.day }, giua: { o: "3.6667 12", ty: giua, ...them.giua }, dia: { o: "12 5.6667", ty: dia },
    thanh: { o: "3.6667 18.3333", ty: noi((a) => a), sy: noi((a, b, c) => (12.6667 + a - c) / 12.6667) },
    khoi1: { o: "12 15", ty: noi((a, b) => b), sy: noi((a, b, c) => (9.3333 + b - c) / 9.3333) }, khoi2: { o: "12 22.3333", ty: noi((a) => a), sy: noi((a, b) => (6.6667 + a - b) / 6.6667) },
  };
};
/** Sóng dâng: dấu hích lúc T thì vành dưới, vành giữa, mặt đĩa nhấc lên lần lượt (cao: mỗi tầng bao nhiêu), rồi đặt xuống lần lượt; hai tầng trên lún quá `qua` rồi yên. T đã gồm độ trễ sau lúc dấu bung. */
export const songTru = (dur, T, { cao = [2.1333, 1.9333, 1.3333], tre = 40, len = 120, giu = 15, roi = 125, qua = 0.6667, lang = 130 } = {}, them = {}) => {
  const s = [0, 1, 2].map((k) => { const a = T + k * tre, b = a + len, c = b + giu, d = c + roi; return `${a}L 0, ${b}S ${-cao[k]}, ${c}L ${-cao[k]}, ${d}F 0` + (k ? `, ${d + 45}O ${(qua * k) / 2}, ${d + 45 + lang}G 0` : ""); });
  return batTang(dur, ...s, them);
};
/** Dấu tròn bán kính 4 ở (14, 14): dùng cho check và dấu tròn khác cùng chỗ. */
export const TRON = {
  giua: "M3.6667 12C3.6667 13.5591 6.968 14.8396 11.1911 14.986", day: "M3.6667 18.3333C3.6667 19.8389 6.7453 21.0848 10.7597 21.3004", phai: 10.5008,
  ho: den("dau", "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667"),
};
const DAU = "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", TICH = "M16.3333 18.6667L18 20.3333L21 17", DUR = 900;
// Dấu chạm mép 24 cả phải lẫn dưới: quá đà bằng xoay và nhấc, không phình to, như box-check. Giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật lên vẽ vụt nét tích ra, hích góc trụ làm sóng truyền từ đáy lên: vành dưới, vành giữa rồi mặt đĩa nhấc lên và đặt xuống lần lượt",
  spec: spec(DUR, {
    dau: { o: "18.6667 18.6667", s: "150O .84, 190G .84, 400O .97, 460G .97, 640G .98, 780G 1", r: "150O -20, 190G -20, 400O 10, 460G 10, 640G -1, 780G 0", tx: "2L -.16, 898.6L -.16, 899.3L 0", ty: "2L -.16, 150O .6, 190G .6, 400O -.5333, 460G -.5333, 640G -.16, 898.6L -.16, 899.3L 0" },
    tich: { o: "18.6667 18.6667", up: "dau", d: "150O .2, 190G .2, 400G 0" },
    ...songTru(DUR, 245),
  }, { tron: true }),
  ve: tru(TRON, (c) => khoet(netDen("tich", TICH), mang("dau", DAU, c), "t")),
};
