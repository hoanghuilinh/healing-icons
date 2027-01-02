import { spec } from "./_td.mjs";
import { net, mang, mo, khoet, den, AN } from "../ky/_dung.mjs";
import { VACH, chemGhim, nuaTren } from "../ky/pin-slash.mjs";
import { chemXich, dai } from "../ky/link-2-slash.mjs";
const DUR = 1080, a = 470, b = 570, O = "12 2.1333", C = b - 8;
const TREN = "M17.8356 6.2016C16.874 3.9285 14.6231 2.3333 12 2.3333C8.5027 2.3333 5.6667 5.1693 5.6667 8.6667V14.3333C5.6667 15.8067 4.4733 17 3 17H7", DUOI = "M12.6563 17H21C19.5267 17 18.3333 15.8067 18.3333 14.3333V11.3229", LAC = "M14 20.5124C13.6007 21.2024 12.8545 21.6667 12 21.6667C11.1455 21.6667 10.3993 21.2024 10 20.5124";
const NOI1 = "M18.3333 11.3229V8.6667A6.3333 6.3333 0 0 0 17.8356 6.2016", NOI2 = "M12.6563 17H7";
const VO = "M21 17a2.6667 2.6667 0 0 1-2.6667-2.6667V8.6667a6.3333 6.3333 0 0 0-12.6667 0v5.6667a2.6667 2.6667 0 0 1-2.6667 2.6667z";
const VOT = "M21 16c-.9187 0-1.6667-.748-1.6667-1.6667V8.6667C19.3333 4.6227 16.044 1.3333 12 1.3333a7.3413 7.3413 0 0 0-7.3333 7.3333v5.6667c0 .9187-.748 1.6667-1.6667 1.6667a1 1 0 0 0 0 2h18a1 1 0 0 0 0-2", LACT = "M10.4013 20a.6667.6667 0 0 0-.652.804C9.98 21.9 10.9067 22.6667 12.0013 22.6667s2.0213-.7667 2.252-1.8627a.6667.6667 0 0 0-.652-.804z";
// Hai góc nhỏ hình gốc vạt đi ở nền Outline Duo: góc nào liền lại đúng lúc ngọn vạch rút qua góc đó.
const VAT = den("vat", "M10.6667 16L11.9053 16.3372L12.0791 17.0519V17.6H10.1333z") + den("vat2", "M17.6048 10.6378L18.3333 11.024H19.0667V8.8z");
// Chuông kêu: đu sang phải rồi sang trái, về tới giữa đúng lúc lưỡi chém tới.
const DU = `45L 0, 160S 7, 325S -23, 475S 18, ${b}S 0`;
const xa = (k) => `40L 0, 190G ${2.6 * k}, ${a}L ${2.6 * k}, ${b - 8}F 0`;
// Nửa dưới rơi: nhanh dần, chạm đáy rồi bị hút lên.
const roi = (k, n = 0) => `${C}L 0, ${C + 130 + n}G ${k}, ${C + 165 + n}S ${k * 1.04}, ${C + 330 + n}G ${-k * 0.05}, ${C + 420}S 0`;
const RX = roi(0.6), RY = roi(2.9), RR = roi(-9), V = chemXich(DUR, 0.92, a, b);
const { tren, duoi, hat, vach, khe, n1, n2 } = chemGhim(DUR, { a, b, tren: { o: O, r: DU, tx: `${b}L 0, ${b + 50}O -.9, ${b + 210}S 0`, ty: `${b}L 0, ${b + 50}O .4, ${b + 210}S 0` }, duoi: { o: O, r: DU, tx: RX, ty: RY }, ngaDuoi: RR, noi: { n1: [14, 14.2, "duoi"], n2: [9.5, 8, "duoi"] }, xa: { tx2: xa(1), ty2: xa(-1) } });
const vat = (x) => ({ o: O, up: "duoi", op: `0L 1, ${V.len(x)}L 1, ${V.len(x) + 1}L 0, ${b}L 0, ${b + 1}L 1` });
const nuaD = (d, c) => khoet(den("duoi", "M62.87 -40L-40 62.87V-40Z") + dai("khe", -4, 3) + (c === 2 && d === VO ? VAT : ""), mang("duoi", d, c), "b");
const vien = net("tren", TREN) + net("duoi", DUOI) + net("n1", NOI1, 1, AN) + net("n2", NOI2, 1, AN);
export default {
  y: "Vạch bay ra khỏi góc cho chuông liền lại, chuông đu rộng ra ngoài hai bên kêu vang, đu về tới giữa thì vạch lao xuống chém phập, nửa dưới tụt xuống, quả lắc lọt qua đáy khung, rồi cả hai bị hút lên khớp lại",
  spec: spec(DUR, {
    tren, duoi, hat, vach, n1: { ...n1, o: O }, n2: { ...n2, o: O },
    khe: { ...khe, o: O, tx3: RX, ty3: RY },
    vat: vat(5), vat2: vat(13),
    lac: { o: O, r: `60L 0, 190S 4, 355S -31, 510S 24, ${C + 40}S -5, ${C + 150}S -13, ${C + 330}S 3, ${C + 430}S 0`, tx: roi(0.6, 20), ty: roi(2.9, 20) },
  }, { tron: true }),
  ve: {
    outline: vien + net("lac", LAC, 2) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, nuaTren(VO, 2), nuaD(VO, 2)) + vien + net("lac", LAC) + net("vach", VACH),
    fill: nuaTren(VOT, 1) + nuaD(VOT, 1) + mang("lac", LACT, 2) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, nuaTren(VOT, 2), nuaD(VOT, 2)) + mang("lac", LACT) + net("vach", VACH),
  },
};
