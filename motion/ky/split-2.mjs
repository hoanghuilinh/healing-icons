import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== split-2: ống bơm. Thân và vách đứng là pít tông cứng, mỗi nhánh là một nét liền gắn ở mũi, đầu kia rút dài ngắn để luôn chạm khúc cong của vách. =====
const GOC = 11, CHOP = 20.3333, TOI = 24;
/** pit: thân và vách đi ngang; a: mũi trên, b: mũi dưới vươn ra bao nhiêu. Mốc viết bằng số khung 60 Hz. */
export const ongBom = (dur, { pit, a, b }) => {
  const [p, x, y] = [pit, a, b].map(k60), P = doc("tx", p, dur), op = hienDong(dur);
  const nhanh = (m) => { const M = doc("tx", m, dur); return gon({ o: "12 12", tx: m, op, d: gonMoc((t) => (1 - (CHOP + M(t) - GOC - P(t)) / TOI) / 1.01, dur, 0.002, nutCua(m, p), 0, 4) }); };
  return spec(dur, { yen: yenNghi(dur), pit: { o: "12 12", tx: p, op }, na: nhanh(x), nb: nhanh(y), ma: { o: "12 12", tx: x, op }, mb: { o: "12 12", tx: y, op } }, { tron: true });
};
const THAN = "M9.3333 9C9.3333 8.0813 10.0813 7.3333 11 7.3333H20.3333V5.3333H11C8.9773 5.3333 7.3333 6.9773 7.3333 9V11H2.3333C1.7813 11 1.3333 11.448 1.3333 12 1.3333 12.552 1.7813 13 2.3333 13H7.3333V15C7.3333 17.0227 8.9773 18.6667 11 18.6667H20.3333V16.6667H11C10.0813 16.6667 9.3333 15.9187 9.3333 15V9Z";
const MUI = "M16.6667 22.3333C16.4107 22.3333 16.1547 22.2361 15.96 22.0401 15.5693 21.6495 15.5693 21.016 15.96 20.6253L18.92 17.6653 15.96 14.7055C15.5693 14.3148 15.5693 13.6813 15.96 13.2907 16.3507 12.9001 16.984 12.9001 17.3747 13.2907L21.0413 16.9573C21.432 17.348 21.432 17.9815 21.0413 18.3721L17.3747 22.0388C17.18 22.2335 16.924 22.332 16.668 22.332ZM16.6667 11C16.4107 11 16.1547 10.9027 15.96 10.7067 15.5693 10.3161 15.5693 9.6827 15.96 9.292L18.92 6.3321 15.96 3.3721C15.5693 2.9814 15.5693 2.3481 15.96 1.9574 16.3507 1.5667 16.984 1.5667 17.3747 1.9574L21.0413 5.6241C21.432 6.0147 21.432 6.6481 21.0413 7.0388L17.3747 10.7054C17.18 10.9001 16.924 10.9987 16.668 10.9987Z";
const CONG = "M11 6.3333c-1.4733 0-2.6667 1.1933-2.6667 2.6667v6c0 1.4733 1.1933 2.6667 2.6667 2.6667M2.3333 12H8.3333", TREN = "M16.6667 2.6667 20.3333 6.3333 16.6667 10", DUOI = "M16.6667 14 20.3333 17.6667 16.6667 21.3333";
const than = (c) => net("pit", CONG, c, AN) + net("na", `M${CHOP} 6.3333h-${TOI}`, c, AN) + net("nb", `M${CHOP} 17.6667h-${TOI}`, c, AN), mui = net("ma", TREN, 1, AN) + net("mb", DUOI, 1, AN);
const nghiThan = (c) => net("yen", CONG + "M11 6.3333h9.3333M11 17.6667h9.3333", c), nghiMui = net("yen", TREN + DUOI);
export const VE = { outline: nghiThan(2) + than(2) + nghiMui + mui, "outline-duo": nghiThan(1) + than(1) + nghiMui + mui, fill: mang("yen", THAN, 2) + than(2) + mang("yen", MUI) + mui, "fill-duo": mo(0.4, mang("yen", THAN, 2), than(2)) + mang("yen", MUI) + mui };
const S = ongBom(900, {
  pit: "10S -1, 15L -1, 20F 2.6, 26L 2.6, 34S -.9, 46S 0", a: "10S -4.6, 15L -4.6, 23O 1.9, 31L 1.9, 43S -.4, 50S 0", b: "10S -4.6, 15L -4.6, 20F -2.5, 22L -2.5, 29O 1.9, 36L 1.9, 47S -.4, 53S 0",
});
export default {
  y: "Ống bơm: pít tông rút lùi hút hai mũi tên thụt vào ống, rồi thân đẩy vách đứng thúc mạnh tới, mũi trên phụt ra trước, mũi dưới phụt theo sau, vách bị dội giật lùi rồi đứng yên",
  spec: S, ve: VE,
};
