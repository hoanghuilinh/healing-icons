import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { tenNe } from "./open-external.mjs";
// ===== Khung lớn và ô nhỏ giành chỗ nhau (maximize-window; minimize-window đi ngược lại thì nhập lại) =====
// Khung lớn đổi cỡ THẬT: góc trên trái dời `e` ra ngoài mỗi trục (âm là thụt vào), hai đầu hở đuổi theo mép ô nhỏ. Ô nhỏ bám góc dưới phải, góc trên trái của nó thụt vào theo `b` (âm là phình ra). Mỗi cỡ một đường liền vẽ sẵn, đổi theo khung hình (`dangNe`), nét luôn dày 2.
const s = (n) => +n.toFixed(2), K = 1.4733, B = 2.6667;
const khungHo = ([e], dy) => { const x = 2.3333 - e, y = 3.6667 + dy - e; return `M${s(7.6667 + (e < 0 ? 0.55 : 1.2) * e)} ${s(15.6667 + dy)}H${s(x + B)}C${s(x + B - K)} ${s(15.6667 + dy)} ${s(x)} ${s(14.4733 + dy)} ${s(x)} ${s(13 + dy)}V${s(y + B)}C${s(x)} ${s(y + B - K)} ${s(x + B - K)} ${s(y)} ${s(x + B)} ${s(y)}H16.33C17.81 ${s(y)} 19 ${s(y + B - K)} 19 ${s(y + B)}V${s(10.3333 + (e < 0 ? 0.4 : 1.1) * e)}`; };
const tamKin = ([e]) => { const x = 2.3333 - e, y = 3.6667 - e; return `M${s(x + B)} 16.33C${s(x + B - K)} 16.33 ${s(x)} 15.14 ${s(x)} 13.67V${s(y + B)}C${s(x)} ${s(y + B - K)} ${s(x + B - K)} ${s(y)} ${s(x + B)} ${s(y)}H16.33C17.81 ${s(y)} 19 ${s(y + B - K)} 19 ${s(y + B)}V13.67C19 15.14 17.81 16.33 16.33 16.33Z`; };
const o = ([b]) => { const x = 11.6667 + 2.2 * b, y = 14.3333 + 1.2 * b; return `M19.67 ${s(y)}H${s(x + 2)}C${s(x + 0.9)} ${s(y)} ${s(x)} ${s(y + 0.9)} ${s(x)} ${s(y + 2)}V18.33C${s(x)} 19.44 ${s(x + 0.9)} 20.33 ${s(x + 2)} 20.33H19.67C20.77 20.33 21.67 19.44 21.67 18.33V${s(y + 2)}C21.67 ${s(y + 0.9)} 20.77 ${s(y)} 19.67 ${s(y)}Z`; };
const TEN = (x, y, l) => ({ chop: [x, y], canh: [[x, y + 4], [x + 4, y]], duoi: [x + l, y + l] });
/** e, b: mốc cỡ khung lớn, ô nhỏ; oMe: cả ô nhỏ dời { tx, ty }; ten: mốc mũi tên (mui, duoi dọc đường chéo). */
export const gianhCho = (dur, { e, b, oMe, ten, nac = 0.13 }) => {
  const fe = doc("tx", e, dur), fb = doc("tx", b, dur), F = dangNe(dur, "k", (t) => [fe(t)], [nac]), O = dangNe(dur, "o", (t) => [fb(t)], [0.08], { o: "21.6667 20.3333", up: "om", tranh: Object.values(oMe) }), T = TEN(6.3333, 7.6667, 3.6667), T2 = TEN(6.3333, 9, 3.6667), T3 = TEN(5.6667, 7, 4);
  const ho = (dy) => lopDang(F, (q) => khungHo(q, dy), "net"), vien = lopDang(O, o, "net"), dacO = lopDang(O, o, "dac"), nen = mo(0.3, lopDang(O, o, "mang", 2));
  // Khung đổi cỡ theo khung hình 60 Hz, mũi tên chạy liên tục: `tenNe` giữ khe với cả cỡ trước lẫn cỡ sau lúc đổi, để màn 75 đến 144 Hz không thấy mũi đâm vào góc khung.
  // Thân tên của Fill Duo lúc nghỉ dài hơn (4 so với 3,67) nên nét động dài theo đúng tỉ lệ đó, chạy chung một mốc `d`.
  return {
    spec: spec(dur, { ...F.bp, ...O.bp, om: { o: "21.6667 20.3333", ...oMe }, ...nhe(tenNe(dur, T, ten, [{ P: F, ve: (q) => khungHo(q, 0) }]).bp) }, { tron: true }),
    ve: { outline: ho(0) + vien + veTen(T, 2), "outline-duo": nen + ho(1.3333) + vien + veTen(T2, 1), fill: ho(0) + dacO + veTen(T, 2), "fill-duo": mo(0.4, lopDang(F, tamKin, "dac", 2)) + veTen(T3, 1).replace(/(data-part="can"[^>]*L)[\d. ]+/, (m, d) => `${d}20.4667 21.8`) + dacO },
  };
};
export default {
  y: "Cửa sổ lớn co rúm lại, mũi tên bị dồn lùi về phía ô nhỏ, rồi mũi tên lao chéo lên húc vào góc cửa sổ lớn, kéo cửa sổ nở bung hết cỡ, hai mép vươn theo, ô nhỏ bị lấn xẹp về góc, rồi cả hai trả chỗ cho nhau",
  ...gianhCho(900, {
    e: "185S -1.5, 292L -1.5, 395O 1.1, 490L 1.1, 680G -.24, 820G 0", b: "292L 0, 420O 1, 510L 1, 690G -.06, 820G 0", oMe: { tx: "292L 0, 420O .5, 510L .5, 690G 0", ty: "292L 0, 420O .9, 510L .9, 690G 0" },
    ten: { mui: "185S -1.5, 215L -1.5, 292F .4, 415O 2.8, 490L 2.8, 690G -.4, 830G 0", duoi: "283L 0, 440O 1.5, 500L 1.5, 700G -.1, 840G 0" },
  }),
};
