import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { hinhTheo, vatTheo, veTheo } from "./follow-obj-down.mjs";
export const H = hinhTheo([0, -1]);
/** Tấm xoay quanh điểm tựa giữa mặt dưới (nơi mũi đội vào). */
export const doi2 = (dur, ten, vat) => spec(dur, { ...tenKeo(dur, H.ten, ten), ...vatTheo(dur, H, { o: "12 8.6667", ...vat }) }, { tron: true });
/** Thân tên thẳng đứng hay nằm ngang: 9 đơn vị cuối (chỗ không bao giờ vẽ tới) bẻ ngang qua lại cho khung bao rộng ra, nếu không Chromium cắt sát mép nét làm thân nghiêng bị răng cưa. Tổng chiều dài giữ nguyên. Sửa mọi thân: cả thân nhìn thấy lẫn thân trong mặt nạ. */
export const noi = (ve, { chop: [x, y], duoi: [p, q] }) => {
  const l = Math.hypot(p - x, q - y), u = (p - x) / l, v = (q - y) / l, S = (z) => +z.toFixed(4) + 0, n = l + 5, b = (k) => `l${S(-v * k)} ${S(u * k)}`, d = `M${x} ${y}l${S(u * n)} ${S(v * n)}${b(2.25)}${b(-4.5)}${b(2.25)}`;
  return Object.fromEntries(Object.entries(ve).map(([k, s]) => [k, s.replace(/(data-part="can"[^>]* d=")[^"]*/g, `$1${d}`)]));
};
const DUR = 1000;
export default {
  y: "Mũi tên làm xiếc: thụp xuống rồi húc vào tấm ván, đội nó lên chóp mũi, ván chúi hẳn sang phải, mũi tên chạy theo đỡ, ván bập bênh sang trái nhẹ hơn, rồi cân lại nằm ngang, mũi tên hạ xuống",
  spec: doi2(DUR, {
    mui: "165S -2.4, 195L -2.4, 285F 1.7, 350O 2.35, 640L 2.35, 740G 1.6, 890G 0", duoi: "165S -.9, 200L -.9, 300F 1.4, 370O 2.9, 640L 2.6, 750G 1.3, 900G 0", lech: "285L 0, 405O 1.8, 580S -1.3, 740S .3, 860S 0", nghieng: "285L 0, 405O 6, 580S -4, 740S 1, 860S 0", cup: "195L 0, 280F 10, 400G 0",
  }, { doc: "283L 0, 350O .75, 640L .75, 740G 0", ngang: "285L 0, 405O 1.8, 580S -1.3, 740S .3, 860S 0", r: "285L 0, 405O 13, 580S -9, 740S 2, 860S 0" }),
  ve: noi(veTheo(H), H.ten),
};
