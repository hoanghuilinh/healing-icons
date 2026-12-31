import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// ---- Thân khiên dùng chung cho shield-check, shield-key, shield-lock, shield-slash ----
/** Đường giữa nét khiên; mảng khiên đặc của Fill; mảng khiên của Fill Duo. */
export const VIEN = "M12.4067 2.464L19.4067 4.704C19.9587 4.8813 20.3333 5.3947 20.3333 5.9733V14.6667C20.3333 18.7067 14.088 20.9973 12.4107 21.54C12.14 21.628 11.86 21.628 11.5893 21.54C9.912 20.9973 3.6667 18.7067 3.6667 14.6667V5.9733C3.6667 5.3933 4.0413 4.88 4.5933 4.704L11.5933 2.464C11.8573 2.38 12.1413 2.38 12.4067 2.464Z";
export const TO = "M12.7107 1.5107L19.7107 3.7507C20.6813 4.0613 21.3333 4.9547 21.3333 5.9733V14.668C21.3333 19.3453 14.7387 21.84 12.7173 22.4933C12.4827 22.5693 12.2427 22.6067 12 22.6067C11.7573 22.6067 11.516 22.568 11.28 22.492C9.2613 21.8387 2.6667 19.344 2.6667 14.6667V5.9733C2.6667 4.9547 3.3173 4.0613 4.288 3.7507L11.2893 1.5107C11.7533 1.3627 12.2453 1.3613 12.7107 1.5107Z";
export const TOD = "M10.8928 1.636C11.1116 1.559 11.5604 1.4008 12.0004 1.401C12.2393 1.4011 12.4811 1.4387 12.7114 1.5116L19.7115 3.7516C20.6761 4.0615 21.3333 4.9592 21.3333 5.9733V14.6667C21.3333 17.1633 19.47 18.9752 17.6999 20.1524C16.2044 21.1469 14.5416 21.8776 12.844 22.4505C12.7729 22.4745 12.6581 22.5132 12.5432 22.5411C12.1229 22.6425 11.6908 22.6245 11.2801 22.4911C10.4107 22.2096 8.3345 21.4696 6.4559 20.2545C4.6325 19.0752 2.6667 17.2319 2.6667 14.6667V5.9733C2.6667 4.9591 3.3219 4.0601 4.289 3.7514C6.4875 3.0479 8.7158 2.4031 10.8928 1.636Z";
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
export const gioLen = (T = 300, { goc = -9, cao = 1.1333, da = 150, giu = T + 170, sau = {} } = {}) => ({
  o: "12 13.3333",
  r: `${da}O ${-0.6 * goc}, ${da + 35}L ${-0.6 * goc}, ${T}F ${goc}, ${T + 85}O ${0.8 * goc}, ${giu}L ${0.8 * goc}, ${sau.r ?? `${giu + 170}G ${-0.13 * goc}, ${giu + 290}G 0`}`,
  ty: `${da}O 1.0667, ${da + 35}L 1.0667, ${T}F ${-cao}, ${giu}L ${-cao}, ${sau.ty ?? `${giu + 170}G .1, ${giu + 290}G 0`}`,
  ...(sau.tx ? { tx: sau.tx } : {}),
});

// ---- shield-alert ----
const GACH = "M12 7.6667V12", CHAM = "M12 17.3333a1.3333 1.3333 0 1 0 0-2.6667a1.3333 1.3333 0 0 0 0 2.6667Z", DUR = 900, T = 295, GO = 480;
// Dấu than: khiên vọt lên thì dấu trĩu lại, khiên đứng thì dấu văng lên rồi gõ xuống. Chấm đi trước gạch nửa bước nên khe giữa hai phần không hẹp hơn lúc nghỉ.
const nay = (y) => `150O ${y[0]}, 185L ${y[0]}, ${T}F ${y[1]}, 390O ${y[2]}, 415L ${y[2]}, ${GO}F ${y[3]}, ${GO + 50}L ${y[3]}, ${GO + 190}G 0`;
export default {
  y: "Khiên hạ xuống ngả ra lấy đà rồi giơ phắt lên và dừng gấp, dấu than bên trong văng lên rồi gõ mạnh xuống, cú gõ làm khiên giật ngả ngược lại, rồi khiên dựng thẳng",
  spec: spec(DUR, {
    khien: gioLen(T, { giu: GO, sau: { r: `${GO + 95}O 5.5, ${GO + 115}L 5.5, ${GO + 260}G -1.1, ${GO + 370}G 0`, ty: `${GO + 95}O .9333, ${GO + 115}L .9333, ${GO + 260}G -.1333, ${GO + 370}G 0` } }),
    gach: { o: "12 12", up: "khien", ty: nay([-0.4, 0.5333, -1.2667, 0.8]), s: `${T}L 1, 390O 1.06, ${GO}F 1.14, ${GO + 50}L 1.14, ${GO + 190}G 1` },
    cham: { o: "12 16", up: "khien", ty: nay([-0.2667, 0.6, -0.9333, 1.1333]), s: `${T}L 1, 390O 1.04, ${GO}F 1.14, ${GO + 50}L 1.14, ${GO + 190}G 1` },
  }, { tron: true }),
  ve: thanKhien({ lo: netDen("gach", GACH) + den("cham", CHAM) }, (c, s) => (s === "fill" ? "" : net("gach", GACH, c) + mang("cham", CHAM, c))),
};
