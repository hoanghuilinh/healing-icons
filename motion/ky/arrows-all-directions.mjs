import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { tenManh, veManh } from "./arrow-down-to-line.mjs";
import { hinhCheo } from "./arrow-down-left.mjs";
import { mocDoi } from "./arrow-bold-right-from-line.mjs";
import { yenNghi } from "./arrow-trend-down.mjs";
import { doc } from "../ky-td/_td.mjs";
// ---- Dùng chung: nhiều mũi tên mảnh trong một icon (arrows-*). Mỗi mũi có HINH riêng (như tenManh) và tên riêng `p`, bộ phận thành p + "tl", p + "ct"...
//   spec: spec(DUR, { yen: yenNghi(DUR), ...chumTen(DUR, [{ p: "a", H, moc, tam }, ...]) }, { tron: true }); ve: veChum([{ p: "a", H }, ...], c) cho phần động, hình nghỉ tự vẽ bằng bộ phận "yen".
const doiTen = (p) => (k) => (k === "yen" ? k : p + k);
export const chumTen = (dur, cac) => Object.assign({}, ...cac.map(({ p, H, moc, tam }) => { const { yen, ...o } = tenManh(dur, H, moc, tam), t = doiTen(p); return yen && Object.fromEntries(Object.entries(o).map(([k, v]) => [t(k), v.up ? { ...v, up: t(v.up) } : v])); }));
/** Phần động của các mũi: thân màu c, hai cánh màu 1. Không kèm hình nghỉ. */
export const veChum = (cac, c = 1) => cac.map(({ p, H }) => veManh(H, ["", ""])[c === 2 ? "outline" : "outline-duo"].replace(/<path [^>]*data-part="yen"[^>]*>/g, "").replace(/data-part="([^"]*)"/g, (_, k) => `data-part="${doiTen(p)(k)}"`)).join("");
/** Dãy mốc đổi giá trị bằng hàm bậc nhất: f(x) = x * k + b. */
const bac1 = (m, k, b) => m.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +(x * k + b).toFixed(4));
/**
 * Vòng tròn nở, co mà nét vẫn dày 2: nhiều vòng vẽ sẵn cách nhau tỉ lệ 1,14, mỗi lúc hiện vòng gần cỡ thật nhất rồi giãn nốt phần lẻ (nét chỉ lệch tới 7%).
 * moc: bán kính thêm vào (đơn vị), ví dụ "150S -1.2, 210F 1.4, 700S 0". Trả về bộ phận "no0"..., "dia" (đĩa đặc của bản tô, mép ngoài bằng mép ngoài vòng), "long" (lòng mờ của Outline Duo). dich: { tx, ty } dời cả vòng.
 */
export const vongNo = (dur, [x, y, R], cap, moc, dich = {}) => {
  const f = doc("tx", moc, dur), o = `${x} ${y}`, n = Math.round(dur * 0.06), cua = (r) => cap.reduce((a, b) => (Math.abs(Math.log(b / r)) < Math.abs(Math.log(a / r)) ? b : a)), doan = [];
  for (let i = 0; i <= n; i++) { const c = cua(R + f(i && (i * dur) / n)); if (doan.at(-1)?.c !== c) doan.push({ c, t: i && mocDoi(i + 0.155, dur) }); }
  const het = dur - 3, op = (c) => `0L 0${doan.map((d, i) => (d.c !== c ? "" : `, ${i ? `${d.t}L 0, ${+(d.t + 0.6).toFixed(1)}L 1` : "1L 1"}, ${doan[i + 1] ? `${+(doan[i + 1].t - 0.4).toFixed(1)}L 1, ${+(doan[i + 1].t + 0.2).toFixed(1)}L 0` : `${het}L 1, ${het + 1}L 0`}`)).join("")}`;
  const nghi = { o, ...dich };
  return { ...Object.fromEntries([...new Set(doan.map((d) => d.c))].map((c) => [`no${cap.indexOf(c)}`, { ...nghi, s: `0L ${+(R / c).toFixed(4)}, ${bac1(moc, 1 / c, R / c)}`, op: op(c) }])), dia: { ...nghi, s: bac1(moc, 1 / (R + 1), 1) }, long: { ...nghi, s: bac1(moc, 1 / R, 1) } };
};
export const capVong = (a, b) => { const n = Math.ceil(Math.log(b / a) / Math.log(1.14)); return Array.from({ length: n + 1 }, (_, i) => +(a * (b / a) ** (i / n)).toFixed(4)); };
export const veVongNo = ([x, y], cap, c) => cap.map((r, i) => net(`no${i}`, `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`, c, AN)).join("");

// ---- arrows-all-directions ----
export const TAM = [12, 12, 3], CAP = capVong(1.85, 4.3);
/** Thứ tự bị hất: chéo qua chéo lại, không chạy quanh vòng. */
export const BON = [["a", 1, -1], ["b", -1, 1], ["c", -1, -1], ["d", 1, 1]].map(([p, h, v]) => ({ p, H: hinhCheo(h, v, [12 + 9 * h, 12 + 9 * v], { dai: 6.1282, canh: 4.6667, toi: 14, khuc: 0 }) }));
const DIA = "M12 15C13.6568 15 15 13.6568 15 12 15 10.3431 13.6568 9 12 9 10.3431 9 9 10.3431 9 12 9 13.6568 10.3431 15 12 15Z";
const NET = ["M3 7.6667V3H7.6667M3 3 7.3333 7.3333", "M16.3333 3H21V7.6667M21 3 16.6667 7.3333", "M21 16.3333V21H16.3333M21 21 16.6667 16.6667", "M7.6667 21H3V16.3333M3 21 7.3333 16.6667"].map((d) => net("yen", d)).join("");
const TO = [
  ["M3 8.6667c.552 0 1-.448 1-1v-2.252l2.6267 2.6267c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-2.6267-2.6267h2.252c.552 0 1-.448 1-1s-.448-1-1-1H3c-.552 0-1 .448-1 1v4.6667c0 .552.448 1 1 1Z", "M21 2h-4.6667c-.552 0-1 .448-1 1s.448 1 1 1h2.252l-2.6267 2.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l2.6267-2.6267v2.252c0 .552.448 1 1 1s1-.448 1-1V3c0-.552-.448-1-1-1Z", "M21 15.3333c-.552 0-1 .448-1 1v2.252l-2.6267-2.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.6267 2.6267h-2.252c-.552 0-1 .448-1 1s.448 1 1 1h4.6667c.552 0 1-.448 1-1v-4.6667c0-.552-.448-1-1-1Z", "M7.6667 20h-2.252l2.6267-2.6267c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-2.6267 2.6267v-2.252c0-.552-.448-1-1-1s-1 .448-1 1v4.6667c0 .552.448 1 1 1h4.6667c.552 0 1-.448 1-1s-.448-1-1-1Z"],
  ["M3 8.6667C3.552 8.6667 4 8.2187 4 7.6667V5.4147L6.6267 8.0413C6.8213 8.236 7.0773 8.3347 7.3333 8.3347 7.5893 8.3347 7.8453 8.2373 8.04 8.0413 8.4307 7.6507 8.4307 7.0173 8.04 6.6267L5.4133 4H7.6653C8.2173 4 8.6653 3.552 8.6653 3 8.6653 2.448 8.2173 2 7.6653 2H3C2.448 2 2 2.448 2 3V7.6667C2 8.2187 2.448 8.6667 3 8.6667Z", "M21 2H16.3333C15.7813 2 15.3333 2.448 15.3333 3 15.3333 3.552 15.7813 4 16.3333 4H18.5853L15.9587 6.6267C15.568 7.0173 15.568 7.6507 15.9587 8.0413 16.1533 8.236 16.4093 8.3347 16.6653 8.3347 16.9213 8.3347 17.1773 8.2373 17.372 8.0413L19.9987 5.4147V7.6667C19.9987 8.2187 20.4467 8.6667 20.9987 8.6667 21.5507 8.6667 21.9987 8.2187 21.9987 7.6667V3C21.9987 2.448 21.5507 2 20.9987 2H21Z", "M21 15.3333C20.448 15.3333 20 15.7813 20 16.3333V18.5853L17.3733 15.9587C16.9827 15.568 16.3493 15.568 15.9587 15.9587 15.568 16.3493 15.568 16.9827 15.9587 17.3733L18.5853 20H16.3333C15.7813 20 15.3333 20.448 15.3333 21 15.3333 21.552 15.7813 22 16.3333 22H21C21.552 22 22 21.552 22 21V16.3333C22 15.7813 21.552 15.3333 21 15.3333Z", "M7.6667 20H5.4147L8.0413 17.3733C8.432 16.9827 8.432 16.3493 8.0413 15.9587 7.6507 15.568 7.0173 15.568 6.6267 15.9587L4 18.5853V16.3333C4 15.7813 3.552 15.3333 3 15.3333 2.448 15.3333 2 15.7813 2 16.3333V21C2 21.552 2.448 22 3 22H7.6667C8.2187 22 8.6667 21.552 8.6667 21 8.6667 20.448 8.2187 20 7.6667 20Z"],
].map((k) => k.map((d) => mang("yen", d)).join(""));
const MUI = veChum(BON), vong = (c) => net("yen", DIA, c) + veVongNo(TAM, CAP, c), DIA4 = "M12 16C14.2092 16 16 14.2092 16 12 16 9.7909 14.2092 8 12 8 9.7909 8 8 9.7909 8 12 8 14.2092 9.7909 16 12 16Z";
/** Dời mọi mốc từ sau ms thứ tu đi tre ms. */
export const treSau = (m, tu, tre) => m.replace(/(^|,)\s*([\d.]+)/g, (_, a, t) => `${a} ${+t > tu ? +t + tre : t}`);
const DUR = 900;
export default {
  y: "Vòng giữa co rút lại nén hơi, hút bốn mũi tên chúi đầu vào, rồi nổ phồng hất bốn mũi văng ra bốn góc lần lượt chéo qua chéo lại, vòng xẹp xuống, các mũi lùi về chỗ",
  spec: spec(DUR, {
    yen: yenNghi(DUR), ...vongNo(DUR, TAM, CAP, "170S -1.2, 190L -1.2, 248F .05, 338L .05, 420O 1.3, 450L 1.3, 620S -.35, 790S 0"),
    ...chumTen(DUR, BON.map((m, i) => ({ ...m, moc: {
      mui: treSau("170S -1.5, 205L -1.5, 275F 2.1, 325O 2.65, 440L 2.65, 640S -.35, 790S 0", 190, i * 22), duoi: treSau("170S -.5, 228L -.5, 300F 1.3, 350O 2, 440L 2, 640S -.35, 790S 0", 190, i * 22), cup: treSau("170S -5, 205L -5, 270F 7, 380O 0", 190, i * 22),
    } }))),
  }, { tron: true }),
  ve: {
    outline: vong(2) + NET + MUI, "outline-duo": mang("long", DIA, 2, 'opacity=".3"') + vong(1) + NET + MUI,
    fill: mang("dia", DIA4, 2) + TO[0] + MUI, "fill-duo": mo(0.4, mang("dia", DIA4, 2)) + TO[1] + MUI,
  },
};
