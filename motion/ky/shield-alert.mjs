import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// ---- Thân khiên dùng chung cho shield-check, shield-key, shield-lock, shield-slash ----
/** Đường giữa nét khiên; mảng khiên đặc của Fill; mảng khiên của Fill Duo. */
export const VIEN = "M9.305 1.848L14.555 3.528C14.969 3.661 15.25 4.046 15.25 4.48V11C15.25 14.03 10.566 15.748 9.308 16.155C9.105 16.221 8.895 16.221 8.692 16.155C7.434 15.748 2.75 14.03 2.75 11V4.48C2.75 4.045 3.031 3.66 3.445 3.528L8.695 1.848C8.893 1.785 9.106 1.785 9.305 1.848Z";
export const TO = "M9.533 1.133L14.783 2.813C15.511 3.046 16 3.716 16 4.48V11.001C16 14.509 11.054 16.38 9.538 16.87C9.362 16.927 9.182 16.955 9 16.955C8.818 16.955 8.637 16.926 8.46 16.869C6.946 16.379 2 14.508 2 11V4.48C2 3.716 2.488 3.046 3.216 2.813L8.467 1.133C8.815 1.022 9.184 1.021 9.533 1.133Z";
export const TOD = "M8.16963 1.22703C8.33372 1.16922 8.67031 1.05063 9.00028 1.05075C9.1795 1.05082 9.36084 1.079 9.53357 1.13368L14.7836 2.81368C15.5071 3.04612 16 3.71943 16 4.48V11C16 12.8725 14.6025 14.2314 13.2749 15.1143C12.1533 15.8602 10.9062 16.4082 9.63302 16.8379C9.57968 16.8559 9.49355 16.8849 9.40738 16.9058C9.09216 16.9819 8.76807 16.9684 8.46011 16.8683C7.80803 16.6572 6.25089 16.1022 4.84192 15.1909C3.47441 14.3064 2 12.9239 2 11V4.48C2 3.71932 2.49139 3.04506 3.21675 2.81358C4.86562 2.28594 6.53686 1.80232 8.16963 1.22703Z";
/** Khiên ở bốn style; bộ phận tên "khien".
 * dau(màu, style): dấu vẽ đè lên (Fill mà dấu là lỗ thì trả về ""); vien: nét hở của icon có dấu ở mép; nen: nền nhạt của outline-duo;
 * ho: hình đen khoét cả ba mảng (khoảng hở quanh dấu, dạng den()/netDen()); lo: hình đen chỉ khoét ở Fill (dấu nằm trong lòng khiên). */
export const thanKhien = ({ vien = VIEN, nen = VIEN, to = TO, toD = TOD, ho = "", lo = "" }, dau = () => "") => ({
  outline: net("khien", vien) + dau(2, "outline"),
  "outline-duo": khoet(ho, mang("khien", nen, 2, 'opacity=".3"'), "n") + net("khien", vien) + dau(1, "outline-duo"),
  fill: khoet(ho + lo, mang("khien", to), "t") + dau(2, "fill"),
  "fill-duo": khoet(ho, mang("khien", toD, 2, 'opacity=".4"'), "d") + dau(1, "fill-duo"),
});
/** Khiên hạ xuống ngả ra lấy đà rồi giơ phắt lên, dừng gấp lúc T và đứng chắn tới lúc `giu`; `sau` là mốc nối tiếp của từng kênh (phải tự đưa về 0). goc âm: đỉnh khiên ngả sang trái. */
export const gioLen = (T = 300, { goc = -9, cao = 0.85, da = 150, giu = T + 170, sau = {} } = {}) => ({
  o: "9 10",
  r: `${da}O ${-0.6 * goc}, ${da + 35}L ${-0.6 * goc}, ${T}F ${goc}, ${T + 85}O ${0.8 * goc}, ${giu}L ${0.8 * goc}, ${sau.r ?? `${giu + 170}G ${-0.13 * goc}, ${giu + 290}G 0`}`,
  ty: `${da}O .8, ${da + 35}L .8, ${T}F ${-cao}, ${giu}L ${-cao}, ${sau.ty ?? `${giu + 170}G .1, ${giu + 290}G 0`}`,
  ...(sau.tx ? { tx: sau.tx } : {}),
});

// ---- shield-alert ----
const GACH = "M9 5.75V9", CHAM = "M9 13a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z", DUR = 900, T = 295, GO = 480;
// Dấu than: khiên vọt lên thì dấu trĩu lại, khiên đứng thì dấu văng lên rồi gõ xuống. Chấm đi trước gạch nửa bước nên khe giữa hai phần không hẹp hơn lúc nghỉ.
const nay = (y) => `150O ${y[0]}, 185L ${y[0]}, ${T}F ${y[1]}, 390O ${y[2]}, 415L ${y[2]}, ${GO}F ${y[3]}, ${GO + 50}L ${y[3]}, ${GO + 190}G 0`;
export default {
  y: "Khiên hạ xuống ngả ra lấy đà rồi giơ phắt lên và dừng gấp, dấu than bên trong văng lên rồi gõ mạnh xuống, cú gõ làm khiên giật ngả ngược lại, rồi khiên dựng thẳng",
  spec: spec(DUR, {
    khien: gioLen(T, { giu: GO, sau: { r: `${GO + 95}O 5.5, ${GO + 115}L 5.5, ${GO + 260}G -1.1, ${GO + 370}G 0`, ty: `${GO + 95}O .7, ${GO + 115}L .7, ${GO + 260}G -.1, ${GO + 370}G 0` } }),
    gach: { o: "9 9", up: "khien", ty: nay([-0.3, 0.4, -0.95, 0.6]), s: `${T}L 1, 390O 1.06, ${GO}F 1.14, ${GO + 50}L 1.14, ${GO + 190}G 1` },
    cham: { o: "9 12", up: "khien", ty: nay([-0.2, 0.45, -0.7, 0.85]), s: `${T}L 1, 390O 1.04, ${GO}F 1.14, ${GO + 50}L 1.14, ${GO + 190}G 1` },
  }, { tron: true }),
  ve: thanKhien({ lo: netDen("gach", GACH) + den("cham", CHAM) }, (c, s) => (s === "fill" ? "" : net("gach", GACH, c) + mang("cham", CHAM, c))),
};
