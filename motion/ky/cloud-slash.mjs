import { spec, net, mo, AN } from "./_dung.mjs";
import { chemNgam } from "./crosshairs-slash.mjs";
import { nuaTren, nuaDuoi, VACH } from "./pin-slash.mjs";
// Đám mây bị chém theo đường chéo: "tren" là nửa trên trái, dính với vạch; "duoi" là nửa dưới phải. "n1" (vai phải), "n2" (đáy trái) là hai đoạn viền chỉ mọc ra lúc vạch đã rút.
const TREN = "M17.2293 6.7707C16.2147 4.9213 14.2613 3.6667 12 3.6667C8.6867 3.6667 6 6.3533 6 9.6667C6 10.1333 6.0653 10.5813 6.1653 11.0173C4.036 11.1067 2.3333 12.8493 2.3333 15C2.3333 16.8053 3.5293 18.3307 5.172 18.828", DUOI = "M10.6563 19H16.6667C19.428 19 21.6667 16.7613 21.6667 14C21.6667 12.3584 20.87 10.9157 19.6468 10.0095";
const NOI = [["n1", "M19.6468 10.0095A5 5 0 0 0 17.952 9.188A6 6 0 0 0 17.2293 6.7707"], ["n2", "M10.6563 19H6.3333A4 4 0 0 1 5.172 18.828"]];
const LONG = "M17.952 9.188C17.704 6.1027 15.1493 3.6667 12 3.6667C8.6867 3.6667 6 6.3533 6 9.6667C6 10.1333 6.0653 10.5813 6.1653 11.0173C4.036 11.1067 2.3333 12.8493 2.3333 15C2.3333 17.2093 4.124 19 6.3333 19H16.6667C19.428 19 21.6667 16.7613 21.6667 14C21.6667 11.6853 20.0867 9.7573 17.952 9.188Z";
const KHOI = "M18.8613 8.436C18.272 5.152 15.38 2.6667 12 2.6667C8.1344 2.6667 5 5.8011 5 9.6667C5 9.8439 5.0079 10.0176 5.0221 10.1877C2.9006 10.7616 1.3333 12.6905 1.3333 15C1.3333 17.7614 3.5719 20 6.3333 20H16.6667C19.9803 20 22.6667 17.3136 22.6667 14C22.6667 11.5253 21.1365 9.3275 18.8613 8.436Z";
const vien = net("tren", TREN) + net("duoi", DUOI) + NOI.map(([p, d]) => net(p, d, 1, AN)).join("");
// Mây chỉ dạt đi khi vạch đã rút gần hết, không thì vạch lệch khỏi khe cắt.
/** Bộ phận của cloud-slash, bản trong khung và bản tự do dùng chung. ngam: tham số của chemNgam; troi: track mây trôi, chung cho cả hai nửa. */
export const chemMay = (dur, ngam, troi) => {
  const { V, bp: { tren, duoi, hat, vach, khe } } = chemNgam(dur, ngam);
  const noi = (tu, toi) => { const u = V.len(tu), v = V.xuong(toi) - 6; return { o: "12 12", up: "duoi", d: `0L 1, ${u}L 1, ${u + 80}O 0, ${v}L 0, ${v + 26}L 1`, op: `0L 0, ${u}L 0, ${u + 1}L 1, ${v + 26}L 1, ${v + 27}L 0` }; };
  return { tren: { ...tren, ...troi }, duoi: { ...duoi, ...troi }, hat, vach, khe, n1: noi(13.6, 14), n2: noi(6, 7.4) };
};
const DUR = 860;
export default {
  y: "Vạch rút về góc kéo đám mây liền lại trôi dạt lên bên trái, mây vừa trôi tới thì vạch chém phập xuống chặn ngang, nửa dưới rơi lệch ra, rồi hai nửa khép lại",
  spec: spec(DUR, chemMay(DUR, { a: 330, b: 425, khoa: [105, 235], co: 0.93, ra: 1.35, xoay: 8.5, giat: 0.7 }, { tx2: "95L 0, 235S -1.9, 250L -1.9, 415S 0", ty2: "95L 0, 235S -2.2, 250L -2.2, 415S 0" }), { tron: true }),
  ve: {
    outline: vien + net("vach", VACH, 2),
    "outline-duo": mo(0.3, nuaTren(LONG, 2), nuaDuoi(LONG, 2)) + vien + net("vach", VACH),
    fill: nuaTren(KHOI, 1) + nuaDuoi(KHOI, 1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, nuaTren(KHOI, 2), nuaDuoi(KHOI, 2)) + net("vach", VACH),
  },
};
