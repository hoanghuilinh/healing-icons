import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { cungGoc, DUOI, MUI, CUNG, DAU } from "./arrow-dashed-rotate-anticlockwise.mjs";
import { canh, doi, DIA } from "./arrow-rotate-anticlockwise-check.mjs";
// Tám chấm cách nhau 22,5 độ trên cùng vòng tròn với cung. Mũi hất tới làm chấm sát mũi nhảy, sóng truyền từng chấm tới đuôi cung rồi hích đuôi.
const R = 9.6667, RAD = Math.PI / 180, O = "12 12", so = (n) => +n.toFixed(4);
/** Góc của tám chấm, từ chấm sát mũi tới chấm sát đuôi. */
export const CHAM = Array.from({ length: 8 }, (_, i) => 180 - 22.5 * i);
/**
 * mui: góc mũi đi tới (dương) hay lùi (âm); bot: đuôi cung ngắn lại, độ; canh: hai cánh ngắn đi; song: { t, cach, nhay, len, xuong, qua }: chấm đầu nhảy lúc t, mỗi chấm sau trễ `cach`,
 * nhảy `nhay` đơn vị theo bán kính (dương là ra ngoài) trong `len` ms, về trong `xuong` ms, lố ngược `qua`; h: 1 cho bản xuôi kim đồng hồ (soi gương); nen: kênh riêng của nền tròn (Outline Duo).
 */
export const chamSong = (dur, { mui, bot, canh: c = "1L 0", song: { t, cach, nhay, len, xuong, qua }, het, root, nen }, h = -1) => {
  const M = doc("tx", mui, dur), B = doc("tx", bot, dur), T = [...Array.from({ length: Math.floor((dur * 60) / 1000) }, (_, i) => so((i * 1000) / 60)), dur], moc = (f) => T.map((x) => `${x}L ${so(f(x))}`).join(", "), op = doi(het);
  const cham = CHAM.map((g, i) => { const a = (h > 0 ? 180 - g : g) * RAD, t0 = t + i * cach, f = (k) => `${t0}L 0, ${t0 + len}O ${so(nhay * k)}, ${t0 + len + xuong}S ${so(-qua * k)}, ${t0 + len + xuong + 110}S 0`; return ["c" + i, { o: `${so(12 + R * Math.cos(a))} ${so(12 + R * Math.sin(a))}`, tx: f(Math.cos(a)), ty: f(Math.sin(a)) }]; });
  return spec(dur, {
    ...(root ? { root: { o: O, ...root } } : {}), ...(nen ? { nen: { o: O, ...nen } } : {}), yen: { o: O, op: op.yen }, cung: { o: O, r: moc((x) => h * M(x)), d: moc((x) => -B(x) / CUNG / 1.01), op: op.dong }, canh: { o: O, r: moc((x) => h * M(x)), d: c, op: op.dong }, ...Object.fromEntries(cham),
  }, { tron: true });
};
const cham = (c) => CHAM.map((g, i) => mang("c" + i, `M${so(11 + R * Math.cos(g * RAD))} ${so(12 + R * Math.sin(g * RAD))}a1 1 0 1 0 2 0a1 1 0 1 0-2 0Z`, c)).join("");
const TO = "M12 1.3333c-3.3173 0-6.3653 1.5427-8.3573 4.064l-.156-1.128c-.0773-.5467-.5893-.928-1.128-.8533-.548.076-.9293.5813-.8547 1.128l.544 3.9267c.0707.5.4987.8627.9893.8627.0453 0 .092-.0027.1387-.0093l3.9253-.5427c.5467-.076.9293-.5813.8547-1.128-.076-.548-.5907-.9253-1.128-.8547l-1.9307.2667c1.5987-2.3027 4.224-3.7333 7.1013-3.7333 4.5293 0 8.3267 3.5347 8.644 8.0493.036.5267.476.9293.996.9293.024 0 .048 0 .072-.0027.5507-.0387.9667-.5173.9267-1.068-.3907-5.556-5.064-9.908-10.6387-9.908Z";
const ten = (yen) => yen + net("cung", cungGoc(DUOI, MUI), 1, AN) + canh(DAU, 1), RO = net("yen", "M21.6427 11.312c-.3533-5.0173-4.5347-8.9787-9.6427-8.9787-4.0413 0-7.5027 2.48-8.9467 6") + net("yen", DAU);
const DUR = 940;
export default {
  y: "Mũi tên vòng rụt lại phía sau rồi quất tới, hất chấm sát mũi nhảy tót vào trong, sóng truyền lần lượt qua tám chấm chạy vòng tới đuôi cung, đuôi bị hích đẩy mũi nhích tới rồi yên",
  spec: chamSong(DUR, {
    mui: "170S -25, 190L -25, 285F 6.3, 310L 6.3, 430S 0, 530L 0, 595O 4.5, 800S 0", bot: "170S 19, 200L 19, 330S 0, 525L 0, 595O 7, 745S 0", canh: "170S .12, 280S 0",
    song: { t: 242, cach: 36, nhay: -1.8, len: 50, xuong: 85, qua: 0.3 }, het: 880,
  }),
  ve: { outline: cham(2) + ten(RO), "outline-duo": mang("nen", DIA, 2, 'opacity=".3"') + cham(1) + ten(RO), fill: cham(2) + ten(mang("yen", TO)), "fill-duo": mo(0.4, cham(2)) + ten(mang("yen", TO)) },
};
