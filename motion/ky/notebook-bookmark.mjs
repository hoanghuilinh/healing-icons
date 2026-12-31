import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { tai } from "./file.mjs";
// Bìa phải hé quanh gáy x = 8,3333: hai nửa trên dưới nghiêng xiên ngược nhau nên mép ngoài cao lên, lùi vào, như cánh cửa mở về phía mắt. Gáy và nửa trái đứng yên.
const X = 8.3333, RONG = 11.3333, PHANG = AN + ' style="stroke-linecap:butt"', DO = 180 / Math.PI;
/** he: dãy mốc 0 (khép) tới 1 (hé hết); cao: mép ngoài vươn thêm mỗi đầu bao nhiêu; hep: bề ngang còn mấy phần lúc hé hết; the: kênh của dải. */
export const boVo = (dur, { he, cao, hep, the }) => {
  const H = track("tx", he, dur), n = Math.round(dur / 10), ghi = (f) => Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${+t.toFixed(2)}L ${f(tai(H, t)).toFixed(4)}`).join(", ");
  const nua = (d) => { const f = (u) => { const a = 1 - (1 - hep) * u, b = (d * cao * u) / RONG, sx = Math.hypot(a, b); return { r: Math.atan2(b, a) * DO, k: Math.atan2(b, a) * DO, sx, sy: a / sx }; }; return { o: `${X} 12`, ...Object.fromEntries(["r", "k", "sx", "sy"].map((k) => [k, ghi((u) => f(u)[k])])) }; };
  // Dải đung đưa quanh miệng trên: xiên quanh gốc đã dời theo ty nên bù lại bằng tx.
  const Y = track("ty", the.ty, dur), K = track("k", the.k, dur), bu = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${+t.toFixed(2)}L ${(tai(Y, t) * Math.tan(tai(K, t) / DO)).toFixed(4)}`).join(", ");
  const dong = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`, bat = { o: "12 12", op: dong };
  return {
    tren: nua(-1), duoi: nua(1), nT: { ...bat, up: "tren" }, nD: { ...bat, up: "duoi" }, trai: bat, lien: { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` },
    mep: { o: "19.6667 12", tx: ghi((u) => -RONG * (1 - hep) * u), sx: ghi((u) => 1 - (1 - hep) * u), sy: ghi((u) => 1 + (2 * cao * u) / 14), op: dong },
    the: { o: "14.6667 2.3333", up: "tren", ...the, tx: bu },
  };
};
const LIEN = "M17 2.3333H7C5.5272 2.3333 4.3333 3.5272 4.3333 5V19C4.3333 20.4728 5.5272 21.6667 7 21.6667H17C18.4728 21.6667 19.6667 20.4728 19.6667 19V5C19.6667 3.5272 18.4728 2.3333 17 2.3333Z", TRAI = `M${X} 2.3333H7C5.5272 2.3333 4.3333 3.5272 4.3333 5V19C4.3333 20.4728 5.5272 21.6667 7 21.6667H${X}`;
const vien = net("lien", LIEN) + net("trai", TRAI, 1, PHANG) + net("nT", `M${X} 2.3333H17C18.4728 2.3333 19.6667 3.5272 19.6667 5V5.5`, 1, PHANG) + net("nD", `M${X} 21.6667H17C18.4728 21.6667 19.6667 20.4728 19.6667 19V18.5`, 1, PHANG) + net("mep", "M19.6667 5V19", 1, PHANG) + net("mep", "M19.6667 4V20", 1, PHANG).replace('stroke-width="2"', 'stroke-width="1"');
// Dải kéo dài lên trên, bị mép trên của bìa cắt: kéo xuống thì dài ra. d: đáy dải so với bản Outline.
const dai = (d) => `M17.3333-8H12V${8.6667 + d}c0 .2693.1627.5133.412.616.2493.1053.5347.0467.7267-.144l1.528-1.528 1.528 1.528c.128.128.2987.1947.472.1947.0853 0 .1733-.016.2547-.0507.2493-.1027.412-.3467.412-.616Z`, the = (c, y, d) => khoet(den("tren", `M0-20H34V${y}H0Z`), mang("the", dai(d), c), "t");
const GOC = "M17 1.3333H7c-2.0227 0-3.6667 1.644-3.6667 3.6667V19c0 2.0227 1.644 3.6667 3.6667 3.6667h10c2.0227 0 3.6667-1.644 3.6667-3.6667V5c0-2.0227-1.644-3.6667-3.6667-3.6667ZM8 20.6667h-1c-.9187 0-1.6667-.748-1.6667-1.6667V5c0-.9187.748-1.6667 1.6667-1.6667h1V20.6667ZM17.3333 8.6667c0 .2693-.1627.5133-.412.616-.0827.0347-.1693.0507-.2547.0507-.1733 0-.344-.068-.472-.1947l-1.528-1.528-1.528 1.528c-.192.1907-.4773.2493-.7267.144-.2493-.1027-.412-.3467-.412-.616V3.3333h5.3333V8.6667Z";
const nuaKhoi = (c, x) => mang("nT", `M${x} 1.3333H17C19.0227 1.3333 20.6667 2.9773 20.6667 5V16H${x}Z`, c, AN) + mang("nD", `M${x} 22.6667H17C19.0227 22.6667 20.6667 21.0227 20.6667 19V8H${x}Z`, c, AN);
const GAY = "M8.3333 2.3333V21.6667", DUR = 900;
export default {
  y: "Dải đánh dấu rụt lên rồi bị kéo tuột xuống thật dài, giật tấm bìa hé ra quanh gáy bên trái, buông tay thì dải co phắt lên, bìa sập lại và cuốn sổ lún nhẹ",
  spec: spec(DUR, {
    root: { o: "12 22", ty: "590L 0, 650O .75, 800G 0" },
    ...boVo(DUR, { he: "245L 0, 395O 1, 480L 1, 595F 0", cao: 1.1, hep: 0.8, the: { ty: "150O -2.6, 200L -2.6, 350S 6, 430O 6.8, 475L 6.8, 610G -1.9, 760G 0", k: "200L 0, 350S 4, 475G -5, 610G 7, 720G -3, 820G 0" } }),
  }, { tron: true }),
  ve: {
    outline: the(2, 2.3333, 0) + net("gay", GAY, 2) + vien,
    "outline-duo": mo(0.3, mang("lien", "M8.3333 2.3333H17C18.4728 2.3333 19.6667 3.5272 19.6667 5V19C19.6667 20.4728 18.4728 21.6667 17 21.6667H8.3333V2.3333Z", 2), mang("nT", "M8.3333 2.3333H17C18.4728 2.3333 19.6667 3.5272 19.6667 5V16H8.3333Z", 2, AN), mang("nD", "M8.3333 21.6667H17C18.4728 21.6667 19.6667 20.4728 19.6667 19V8H8.3333Z", 2, AN)) + the(1, 2.3333, 0) + net("gay", GAY) + vien,
    fill: mang("lien", GOC) + mang("trai", "M9.3333 1.3333H7c-2.0227 0-3.6667 1.644-3.6667 3.6667V19c0 2.0227 1.644 3.6667 3.6667 3.6667H9.3333V20.6667H7c-.9187 0-1.6667-.748-1.6667-1.6667V5c0-.9187.748-1.6667 1.6667-1.6667H9.3333Z", 1, AN) + khoet(den("the", dai(0)) + `<path data-part="tren" fill="#fff" d="M8.6-20H34V3.3333H8.6Z"/>`, nuaKhoi(1, 8)),
    "fill-duo": mo(0.4, mang("lien", "M7 1.3333C4.975 1.3333 3.3333 2.9743 3.3333 5V19C3.3333 21.0257 4.975 22.6667 7 22.6667H17C19.0249 22.6667 20.6667 21.0257 20.6667 19V5C20.6667 2.9743 19.0249 1.3333 17 1.3333H7Z", 2), nuaKhoi(2, 7)) + the(1, 1.3333, -2) + mang("gay", "M7 22.6667H8V1.3333H7C4.975 1.3333 3.3333 2.9743 3.3333 5V19C3.3333 21.0257 4.975 22.6667 7 22.6667Z"),
  },
};
