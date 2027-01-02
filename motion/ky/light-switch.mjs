import { spec, net, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// Mặt công tắc gập quanh vạch giữa Y. Nửa nào bật ra phía người xem thì loe rộng và dài, nửa bị ấn vào thì thon và ngắn. Mọi style uốn cùng một hàm trên từng điểm của đường gốc.
const Y = 11.6667, NUA = 4.3333, LOE = 1.2, s = (n, u) => `${+n.toFixed(u ? 1 : 2) + 0}`.replace(/^(-?)0\./, "$1."); // hình nghỉ giữ hai số lẻ, dáng lúc chạy một số lẻ cho nhẹ
/** u = 1 - g; g: 1 là hình nghỉ (nửa dưới bật ra), 0 là phẳng, -1 là nửa trên bật ra hết. no: khoảng đường tô cách đường giữa nét. cao: nửa trên vươn thêm khi bật ra. */
const lun = (u) => (u ? Math.min(0.95, 0.28 + 0.72 * Math.max(0, 1 - u / 2)) : 1); // đế còn dày bao nhiêu
const uon = (d, [u], { no = 0, chan = 0, cao = 0.1 } = {}) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => {
  let x = +a - 12, y = +b; const g = 1 - u, m = lun(u);
  const day = 19.6667 + no; if (chan) y = day + (y - day) * (y > day ? m : 1); // đế nằm dưới mép đáy, thụt vào khi nửa dưới lún
  if (y > Y) { const t = (Math.min(y, day) - Y) / 8, w = NUA + no; x *= (w + LOE * t * ((1 + g) / 2)) / (w + LOE * t); y -= t * (1 - g) * 0.55; }
  else { const t = (Y - y) / 9.3333, k = (1 - g) / 2; x *= 1 + (LOE * t * k) / NUA; y -= t * k * cao * 9.3333; }
  return `${s(x + 12, u)} ${s(y, u)}`;
});
/** Lúc chạy, đế có thêm một nét lót chui dưới mép đáy của mặt công tắc để chỗ giáp không hở sợi sáng. */
const lot = (d, [u]) => { const y = s(19.6667 + Math.min(0.9, 2 * lun(u) - 0.05) / lun(u)); return u ? `${d}M7.8 ${y}L16.2 ${y}` : d; };
const MAT = "M8.3333 2.3333L15.6667 2.3333C16.0347 2.3333 16.3333 2.632 16.3333 3L16.3333 11.6667L17.532 18.8907C17.6 19.2973 17.2867 19.6667 16.8747 19.6667L7.1253 19.6667C6.7133 19.6667 6.4 19.2973 6.468 18.8907L7.6667 11.6667L7.6667 3C7.6667 2.632 7.9653 2.3333 8.3333 2.3333Z";
const DE = "M17.5253 19.1467L17.14 20.6613C16.9893 21.252 16.4573 21.6667 15.848 21.6667L8.152 21.6667C7.5427 21.6667 7.0107 21.2533 6.86 20.6613L6.4747 19.1467";
const DUOI = "M7.6667 11.6667L6.468 18.8907C6.4 19.2973 6.7133 19.6667 7.1253 19.6667L16.8747 19.6667C17.2867 19.6667 17.6 19.2973 17.532 18.8907L16.3333 11.6667Z";
const TREN = "M8.3333 1.3333L15.6667 1.3333C16.5872 1.3333 17.3333 2.0794 17.3333 3L17.3333 12L6.6667 12L6.6667 3C6.6667 2.0794 7.4128 1.3333 8.3333 1.3333Z";
const DUOI_TO = "M17.3333 12L6.6667 12L5.4806 18.7265C5.4011 19.2109 5.5366 19.703 5.853 20.0774C6.1707 20.4518 6.6342 20.6666 7.1251 20.6666L16.8751 20.6666C17.366 20.6666 17.8295 20.4518 18.1472 20.0774C18.4636 19.703 18.5991 19.2109 18.5196 18.7265Z";
const DE_TO = "M18.1472 20.0775C17.8295 20.4519 17.366 20.6667 16.8751 20.6667L7.1251 20.6667C6.6342 20.6667 6.1707 20.4519 5.853 20.0775C5.6969 19.893 5.5859 19.6791 5.5219 19.4524L5.8907 20.9088C6.155 21.944 7.0847 22.6667 8.1524 22.6667L15.8477 22.6667C16.9141 22.6667 17.845 21.944 18.1094 20.907L18.4782 19.4526C18.4142 19.6795 18.3033 19.893 18.1472 20.0775Z";
/** gat: mốc của mặt công tắc (1 nghỉ, -1 bật hẳn sang nửa trên); ca: mốc của cả công tắc. */
export const batTat = (dur, { gat, ca, cao = 0.1, nac = 0.15 }) => {
  const G = doc("tx", gat, dur), P = dangNe(dur, "m", (t) => [1 - G(t)], [nac], { o: "12 11.6667", up: "ca", tranh: Object.values(ca) });
  const v = (d, kieu, c, k = {}) => lopDang(P, (g) => uon(d === DE ? lot(d, g) : d, g, { cao, ...k }), kieu, c), day = { chan: 1 }, to = { no: 1 };
  // Nét lót của dáng nghỉ chỉ hiện khi đang chạy, để hình nghỉ giữ đúng hình gốc.
  const nghi = P.bp.m0.op.replace("0L 1", "0L 0, 1L 1") + `, ${dur - 3}L 1, ${dur - 2}L 0`, lotNghi = (c) => net("lot", "M7.8 20.6L16.2 20.6", c, AN);
  return {
    spec: spec(dur, { ca: { o: "12 21.6667", ...ca }, lot: { o: "12 11.6667", up: "ca", op: nghi }, ...P.bp }, { tron: true }),
    ve: {
      outline: net("ca", "M7.6667 11.6667H16.3333") + v(DE, "net", 2, day) + lotNghi(2) + v(MAT, "net", 1),
      "outline-duo": mo(0.3, v(DUOI, "mang", 2)) + net("ca", "M7.6667 11.6667H16.3333") + v(DE, "net", 1, day) + lotNghi(1) + v(MAT, "net", 1),
      fill: v(DE, "net", 2, day) + lotNghi(2) + v(MAT, "net", 1) + v(TREN, "mang", 1, to),
      "fill-duo": mo(0.4, v(DE_TO, "mang", 2, { ...day, ...to })) + v(TREN, "mang", 1, to) + mo(0.2, v(DUOI_TO, "mang", 2, to)),
    },
  };
};
export default {
  y: "Bập công tắc: nửa dưới nhô thêm ra, rồi bị ngón tay ấn bập vào, nửa trên bật loe ra phía người xem, đế thụt lên, cả công tắc giật theo cú bấm, đứng một nhịp rồi bập ngược lại, nửa dưới bật ra quá tay và đế dộng xuống",
  ...batTat(860, {
    gat: "0L 1, 120S 1.3, 150L 1.3, 265F -1, 300O -1.2, 420L -1, 530F 1, 585O 1.35, 720S 1",
    ca: { ty: "120S -.4, 265F .5, 320O 1.5, 420L 1.4, 530F 0, 585L 0, 740S 0" },
  }),
};
