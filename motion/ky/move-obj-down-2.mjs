import { spec, net, mang, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { gocRoi, veGocRoi } from "./focus.mjs";
import { noi } from "./follow-obj-up.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
// ===== Dùng chung cho move-obj-down-2 và move-obj-up-2: ô đặc và khung đứt cỡ 6,67 cùng một cột, mũi tên dài bên cạnh =====
//   HÌNH  H = { ten, khung: { nua, bo, chan, tam } cho gocRoi của focus.mjs, o: [x, y] tâm ô đặc }.
//   VẼ    veDut(H). Bộ phận: g0 đến g3 (góc khung đứt: trên trái, trên phải, dưới phải, dưới trái), o (ô đặc), mũi tên của tenKeo.
export const hinhDut = (len = false) => ({ ten: len ? { chop: [17, 3.6667], canh: [[20.3333, 7], [13.6667, 7]], duoi: [17, 20.3333] } : { chop: [17, 20.3333], canh: [[13.6667, 17], [20.3333, 17]], duoi: [17, 3.6667] }, khung: { nua: 3.3333, bo: 1.3333, chan: 0.3333, tam: [7, len ? 17 : 7] }, o: [7, len ? 7 : 17] });
export const veDut = (H) => {
  const [x, y] = H.o, O = (r, b) => { const k = +(b * 0.4477).toFixed(4), c = +(2 * (r - b)).toFixed(4), q = (...n) => n.map((v) => +v.toFixed(4)).join(" "); return `M${q(x - r + b, y - r)}h${c}c${q(b - k, 0, b, k, b, b)}v${c}c${q(0, b - k, -k, b, -b, b)}h${-c}c${q(k - b, 0, -b, -k, -b, -b)}v${-c}c${q(0, k - b, k, -b, b, -b)}Z`; };
  const v = O(3.3333, 1.3333), t = O(4.3333, 2.3333), g = (c) => veGocRoi(c, H.khung);
  return noi({ outline: g(1) + net("o", v) + veTen(H.ten, 2), "outline-duo": mang("o", v, 2, 'opacity=".3"') + g(1) + net("o", v) + veTen(H.ten, 1), fill: g(1) + mang("o", t) + veTen(H.ten, 2), "fill-duo": mo(0.4, g(2)) + mang("o", t) + veTen(H.ten, 1) }, H.ten);
};
// ===== move-obj-down-2: khung đứt là lò xo nén, ô đặc là viên đạn =====
export const H = hinhDut();
/** o: mốc lên xuống của ô (âm là lên, ép vào đáy khung); bep: ô bẹp lúc chạm đất (0,08 là 8%); tren: mốc hai góc trên; duoi: mốc hai góc dưới sau khi đã bắn; ten: mốc mũi tên.
 *  Đáy khung chỉ bắt đầu bị ép khi ô đã chạm (cách nhau CHAM), bị ép bao nhiêu thì khung phình ngang bấy nhiêu phần. */
const CHAM = 0.9;
export const banLoXo = (dur, { o, bep, tren, duoi, ten }) => {
  const Y = doc("tx", o, dur), T = doc("tx", tren, dur), D = doc("tx", duoi, dur), B = doc("tx", bep, dur), day = (t) => Math.min(0, Y(t) + CHAM) + D(t), am = (f) => (t) => -f(t);
  const ngang = (t) => Math.max(-0.35, Math.min(0.75, (T(t) - day(t)) * 0.24)), x = ghi(ngang, dur), nx = ghi(am(ngang), dur), y1 = ghi(T, dur), y2 = ghi(day, dur);
  return spec(dur, nhe({
    ...gocRoi(dur, [{ x: nx, y: y1 }, { x, y: y1 }, { x, y: y2 }, { x: nx, y: y2 }], H.khung),
    o: khung(dur, `${H.o[0]} 21.3333`, undefined, (t) => ({ ty: Y(t), sx: 1 + B(t) * 0.7, sy: 1 - B(t) })), ...tenKeo(dur, H.ten, ten),
  }), { tron: true });
};
export default {
  y: "Khung đứt là lò xo của khẩu súng đồ chơi: ô đặc ép ngược lên đáy khung, khung bị nén thấp lùn và phình ngang, rồi lò xo bật bung, bắn ô đặc phóng xuống cùng mũi tên, ô đập đất bẹp một cái, khung giật nẩy lên vì sức bật rồi co về",
  spec: banLoXo(920, {
    o: "185S -3.7, 232L -3.7, 335F 2.1, 385L 2.35, 440L 2.35, 555O -.5, 690S .15, 800S 0", bep: "325L 0, 372O .11, 430L .09, 540S -.05, 690S 0",
    tren: "60L 0, 185S .3, 250L .3, 350O -1.45, 410L -1.45, 590S .3, 760S 0", duoi: "312L 0, 362O .7, 480S -.9, 640S .25, 780S 0",
    ten: { mui: "185S -2.8, 232L -2.8, 335F 1.7, 365O 2, 440L 2, 620G -.3, 790G 0", duoi: "185S -1.2, 240L -1.2, 365F 3.4, 410O 4, 450L 4, 640G -.3, 800G 0", cup: "232L 0, 320S 8, 375O -2, 440L -2, 600G 0" },
  }),
  ve: veDut(H),
};
