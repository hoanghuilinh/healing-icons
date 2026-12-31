import { spec, net, mo, khoet, den, mang, track, AN } from "./_dung.mjs";
import { VACH, chemXich, dai } from "./link-2-slash.mjs";
import { chemGhim, nuaTren } from "./pin-slash.mjs";
import { khung, tai } from "./file.mjs";
import { SAO } from "./star-lock.mjs";
const TREN = "M6.5947 17.4053L7.1667 14.068L2.3333 9.356L9.0133 8.3853L12 2.3333L14.9867 8.3853L15.5347 8.4653", DUOI = "M20.4731 9.1831L21.6667 9.356L16.8333 14.068L17.9747 20.72L12 17.58";
const NOI = [["n1", "M20.4731 9.1831L15.5347 8.4653"], ["n2", "M12 17.58L6.0253 20.72L6.5947 17.4053"]];
/** Sao sáng bừng lên rồi bị chém tắt. a, b: vạch bắt đầu chém, chém xong; sang: { x, y } dãy mốc cánh sao vươn ngang, vươn dọc lúc vạch rút; tat: mỗi nửa xẹp vào vạch còn bao nhiêu phần; giu: giữ ở đỉnh. */
export const tatSao = (dur, { a, b, sang, tat, dai: D = 120, giu = 45, ve = 175, xa }) => {
  const V = chemXich(dur, 0.92, a, b), C = V.xuong(6) + 4, o = SAO.tam, [ox, oy] = o.split(" ").map(Number), h = 1 - tat;
  const X = track("sx", sang.x, dur), Y = track("sy", sang.y, dur), K = track("s", `${C}L 1, ${C + D}O ${tat}, ${C + D + giu}L ${tat}, ${C + D + giu + ve}G ${1 + h * 0.16}, ${C + D + giu + ve + 110}G 1`, dur);
  // Nửa trên co về tâm vạch, nửa dưới co về mép dưới của khe hở: hai đầu nét chỉ trượt dọc vết cắt nên khe luôn bằng hình gốc.
  const nua = (p) => khung(dur, o, undefined, (t) => { const k = tai(K, t); return { sx: k * tai(X, t), sy: k * tai(Y, t), tx: (p - ox) * (1 - k), ty: (p - oy) * (1 - k) }; });
  const bp = chemGhim(dur, { a, b, tren: {}, duoi: {}, ngaDuoi: `${C}L 0`, noi: { n1: [12.6, 14.2, "duoi", 14.6], n2: [4.6, 8.4, "duoi", 10, 5.4] }, ...(xa ? { xa } : {}) });
  // chan: Outline Duo chỉ tô nền chân trái khi viền của nó đã mọc gần xong.
  const u = V.len(9.4), v = V.xuong(9.6);
  return { ...bp, tren: nua(12), duoi: nua(14.12), chan: { o, up: "duoi", op: `0L 1, ${u}L 1, ${u + 1}L 0, ${v}L 0, ${v + 1}L 1` } };
};
// Khe chỉ từ mép trên của vạch trở xuống, như heart-slash.
const nuaD = (d, c, them = "") => khoet(them + den("duoi", "M62.87 -40L-40 62.87V-40Z") + dai("khe", -0.6, 3), mang("duoi", d, c), "b");
const CHAN = den("chan", "M11.3475 16.9423L12 17.58V17.65L5 21.7V17H11.3Z");
const vien = net("tren", TREN) + net("duoi", DUOI) + NOI.map(([p, d]) => net(p, d, 1, AN)).join(""), DUR = 860;
export default {
  y: "Vạch rút về góc cho ngôi sao liền lại và sáng bừng lên, các cánh vươn dài ra, vạch chém phập xuống thì sao tắt phụt, hai nửa cùng xẹp lại vào vạch, nín một nhịp rồi nở về cỡ cũ",
  spec: spec(DUR, tatSao(DUR, { a: 270, b: 360, sang: { x: "75L 1, 225S 1.07, 330L 1.06, 440G 1", y: "50L 1, 200S 1.085, 330L 1.065, 440G 1" }, tat: 0.81 }), { tron: true }),
  ve: {
    outline: vien + net("vach", VACH, 2),
    "outline-duo": mo(0.3, nuaTren(SAO.nen, 2, "a", CHAN), nuaD(SAO.nen, 2, CHAN)) + vien + net("vach", VACH),
    fill: nuaTren(SAO.khoi, 1) + nuaD(SAO.khoi, 1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, nuaTren(SAO.khoi, 2), nuaD(SAO.khoi, 2)) + net("vach", VACH),
  },
};
