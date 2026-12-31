import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { VACH, chemGhim, nuaDuoi, nuaTren } from "./pin-slash.mjs";
const TREN = "M16.3333 7.6667V5C16.3333 3.5267 15.14 2.3333 13.6667 2.3333H10.3333C8.86 2.3333 7.6667 3.5267 7.6667 5V10.6667C7.228 11.1293 6.7373 11.7347 6.292 12.5C5.4253 13.9867 5.1187 15.4013 5 16.3333H7.6667";
const DE = "M12 16.3333H19C18.8813 15.4013 18.576 13.9867 17.708 12.5C17.6393 12.382 17.5695 12.268 17.4988 12.1576", KIM = "M12 21.6667V16.3333";
const NOI = [["n1", "M17.4988 12.1576C17.1126 11.5514 16.7044 11.058 16.3333 10.6667V7.6667"], ["n2", "M12 16.3333H7.6667"]];
const MU = "M16.3333 5C16.3333 3.5267 15.14 2.3333 13.6667 2.3333H10.3333C8.86 2.3333 7.6667 3.5267 7.6667 5V10.6667C7.228 11.1293 6.7373 11.7347 6.292 12.5C5.4253 13.9867 5.1187 15.4013 5 16.3333H19C18.8813 15.4013 18.576 13.9867 17.708 12.5C17.2627 11.7347 16.772 11.1293 16.3333 10.6667Z";
// Mũ đinh ở hai bản tô; kim nối vào đáy mũ.
const MUT = "M5 17.3333H19c.2867 0 .56-.124 .7507-.3387c.1893-.216 .2773-.5013 .2413-.7867c-.192-1.508-.6693-2.924-1.42-4.2107c-.28-.48-.608-.932-.96-1.3667L17.3333 10.2787V5c0-2.0227-1.644-3.6667-3.6667-3.6667h-3.3333c-2.0227 0-3.6667 1.644-3.6667 3.6667v5.2787c-.4693 .5333-.884 1.1093-1.2387 1.7173c-.7507 1.2867-1.228 2.7027-1.42 4.2107c-.036 .2853 .052 .572 .2413 .7867c.1907 .216 .464 .3387 .7507 .3387Z";
const KIMT = (y) => `M11 ${y}V21.6667C11 22.2189 11.4477 22.6667 12 22.6667C12.5523 22.6667 13 22.2189 13 21.6667V${y}Z`;
/** Bộ phận của pin-tack-slash, dùng chung cho hai bản. nhac: dãy mốc nhổ lên rồi ấn phập xuống trước nhát chém; nga: dãy mốc đinh nghiêng lúc nhổ; do_: nửa dưới đổ bao nhiêu độ quanh mũi kim, về chạm chỗ cũ thì nảy ra một cái nhỏ (không lấn về phía vạch); hat: nửa trên dính vạch bật lên bao nhiêu (mỗi trục). */
export const chemDinh = (dur, { a, b, nhac, nga, do_, hat: H, dai: D = 125, giu = 30, ve = 165, ...them }) => {
  const C = b - 12, h = `${C}L 0, ${C + 90}O ${-H}, ${C + D + giu - 10}L ${-H}, ${C + D + giu + ve - 10}G ${H * 0.05}, ${C + D + giu + ve + 90}G 0`;
  return chemGhim(dur, {
    a, b, tren: { tx: h, ty: `${nhac}, ${h}`, ...(nga ? { r: nga } : {}) }, hat: { tx: h, ty: h },
    duoi: { ty: nhac, ...(nga ? { r: nga } : {}) }, ngaDuoi: `${C}L 0, ${C + D}O ${do_}, ${C + D + giu}L ${do_}, ${C + D + giu + ve - 25}G 0, ${C + D + giu + ve + 35}O ${do_ * 0.14}, ${C + D + giu + ve + 110}G 0`,
    noi: { n1: [13.6, 13.4, "duoi"], n2: [9.2, 9.6, "duoi"] }, ...them,
  });
};
const nets = net("duoi", KIM) + net("duoi", DE) + net("tren", TREN) + NOI.map(([p, d]) => net(p, d, 1, AN)).join("");
export default {
  y: "Vạch rút về góc cho đinh ghim liền lại, đinh nhổ mũi lên rồi ấn phập xuống, vừa cắm chặt thì vạch chém ngang, đế đinh còn cắm kim đổ nghiêng sang phải quanh mũi kim, mũ đinh bật lên, rồi hai nửa khép về khớp lại",
  spec: spec(920, chemDinh(920, { a: 365, b: 455, nhac: "70L 0, 195O -1.15, 225L -1.15, 295F 1, 325L 1, 395G 0", do_: 12, hat: 0.55 }), { tron: true }),
  ve: {
    outline: nets + net("vach", VACH, 2),
    "outline-duo": mo(0.3, nuaTren(MU, 2), nuaDuoi(MU, 2)) + nets + net("vach", VACH),
    fill: nuaTren(MUT, 1) + nuaDuoi(MUT + KIMT(15.6), 1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, nuaTren(MUT, 2), nuaDuoi(MUT, 2)) + mang("duoi", KIMT(17.3333)) + net("vach", VACH),
  },
};
