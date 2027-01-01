import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { CHAY, NGHI, ten } from "./arrows-opposite-direction-x.mjs";
import { lun } from "./circle-arrow-down.mjs";
// Gốc của vòng tròn HỞ MIỆNG (circle-arrow-out, circle-login, circle-logout, circle-open-arrow-*). Cách dùng:
//   const V = vongHe({ tam: [12, 12], r: 9.6667, h: 180, he: [33.48, 33.48] });
//     huong (tuỳ chọn): hướng lực của dat, doc, mặc định ngược miệng. Hướng chéo thì nét được vẽ xoay sẵn ngược lại để bù góc trong lun, nên phải khai ở vongHe, đừng đổi ở di
//     h: hướng của miệng, độ (180 trái, 270 lên). he: nửa góc hở lúc nghỉ của mép thứ nhất (phía theo chiều kim đồng hồ từ miệng) và mép thứ hai; hai mép lệch nhau được
//   V.net(màu)        nét động: hai nửa vòng nối ở lưng, mỗi nửa tự dài ngắn để mép miệng chạy dọc vòng, nét dày 2
//   V.di(dur, { he, he2, dat, doc, ngang, huong })   he: miệng hé thêm mỗi bên, độ (dương là hé, âm là khép, -he[0] là ngậm kín); he2 cho riêng mép thứ hai; còn lại như nhipVong ở circle-arrow-down.mjs, lực theo `huong` (mặc định ngược miệng)
//   Kèm bộ phận `vg` cho nền tròn mờ của Outline Duo. Cỡ giữ .94 tới 1.06 vì ở đây nét co theo vòng.
const RAD = Math.PI / 180, so = (v) => +v.toFixed(4);
export const vongHe = ({ tam: [x, y] = [12, 12], r = 9.6667, h = 180, he: [a, b = a], huong: luc = (h + 180) % 360 }) => {
  const xoay = luc % 90 ? luc : 0, p = (g) => `${so(x + r * Math.cos((g - xoay) * RAD))} ${so(y + r * Math.sin((g - xoay) * RAD))}`, lung = h + 180;
  // Mép thứ nhất ở góc h + a: nửa vòng đi từ lưng, giảm góc tới h. Mép thứ hai ở h - b. Chẻ khúc 10 độ vì Chromium vẽ hụt nét chạy trên cung dài.
  const nua = [-1, 1].map((q) => `M${p(lung)}` + Array.from({ length: 18 }, (_, i) => `A${r} ${r} 0 0 ${q > 0 ? 1 : 0} ${p(lung + q * 10 * (i + 1))}`).join(""));
  return {
    net: (c) => nua.map((d, i) => net(`v${i + 1}`, d, c, AN)).join(""),
    di: (dur, { he = "1L 0", he2 = he, huong = luc, ...v }) => {
      if ((huong % 90 || xoay) && huong !== luc) throw Error("hướng lực chéo phải khai ở vongHe({ huong })");
      const L = lun(dur, { h: huong, ...v }, r, [x, y], r), d = (m, g) => `0L ${so(g / 181.8)}, ${m}`.replace(/(\s)(-?[\d.]+)(?=,|$)/g, (s, k, w, i) => (i < 4 ? s : k + so(Math.max(0, +w + g) / 181.8)));
      return { v1: { ...L, d: d(he, a), ...CHAY(dur) }, v2: { ...L, d: d(he2, b), ...CHAY(dur) }, vg: L };
    },
  };
};
export const V = vongHe({ h: 180, he: [33.48] });
export const A = ten("a", [15, 12], [2.3333, 12], [[10.6667, 16.3333], [10.6667, 7.6667]], { them: 2, xoe: true });
const CUNG = "M3.9373 6.6667c1.7307-2.6107 4.696-4.3333 8.0627-4.3333 5.3387 0 9.6667 4.328 9.6667 9.6667s-4.328 9.6667-9.6667 9.6667c-3.368 0-6.332-1.7213-8.0627-4.3333", TEN = "M10.6667 16.3333 15 12 10.6667 7.6667M15 12H2.3333";
const CHUAN = "M3.937 6.667A9.66 9.66 0 0 1 12 2.333 9.667 9.667 0 0 1 21.667 12a9.667 9.667 0 0 1-17.73 5.334"; // đường Outline sau khi chuẩn hoá
const DIA = "M2.3333 12a9.6667 9.6667 0 1 0 19.3333 0a9.6667 9.6667 0 1 0 -19.3333 0Z";
export const nuot = (dur, { ten: t, vong }) => spec(dur, { ...NGHI(dur), ...V.di(dur, vong), ...A.di(dur, t) }, { tron: true });
export default {
  y: "Mũi tên thụt lại trước miệng vòng, miệng há ra, tên luồn tọt vào trong, miệng ngậm kín sau đuôi, vòng nuốt ực một cái rồi miệng hé lại cho đuôi tên ló ra",
  spec: nuot(940, {
    ten: {
      mui: "150S -3.2, 175L -3.2, 340F 2.6, 400S 3.1, 540S 1.9, 750S -.35, 880G 0",
      duoi: "150S -.9, 175L -.9, 340F 4.6, 400S 5.3, 540S 4.3, 750S -.5, 880G 0",
      xoe: "150S 5, 175L 5, 340F -6, 400S 5, 540S 0, 750S 0, 880G 0",
    },
    vong: {
      he: "150S 13, 285L 13, 420S -33.48, 530L -33.48, 720S 5, 880G 0",
      dat: "400L 0, 490S .9, 640S -.3, 820G 0",
      doc: "400L 0, 490S -.06, 640S .03, 820G 0", ngang: "400L 0, 490S .05, 640S -.02, 820G 0",
    },
  }),
  ve: {
    outline: net("yen", CHUAN) + V.net(1) + net("yen", TEN, 2) + A.net(2),
    "outline-duo": mang("vg", DIA, 2, 'opacity=".3"') + net("yen", CUNG) + V.net(1) + net("yen", TEN) + A.net(1),
    fill: mang("yen", "M12 1.3333c-3.5867 0-6.9133 1.7867-8.896 4.78-.3053.46-.18 1.0813.28 1.3867.4627.3053 1.0827.1813 1.3867-.28 1.612-2.4333 4.3147-3.8853 7.2293-3.8853 4.7787 0 8.6667 3.888 8.6667 8.6667s-3.888 8.6667-8.6667 8.6667c-2.9147 0-5.6173-1.452-7.2293-3.8853-.3053-.4613-.9267-.5853-1.3867-.28-.46.3053-.5853.9253-.28 1.3867 1.984 2.9933 5.3093 4.78 8.896 4.78 5.8813 0 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Z") + V.net(1) + mang("yen", "M9.96 15.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.3333-4.3333c.3907-.3907.3907-1.024 0-1.4147l-4.3333-4.3333c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.6267 2.6267H2.3333c-.552 0-1 .448-1 1s.448 1 1 1h10.252l-2.6267 2.6267Z", 2) + A.net(2),
    "fill-duo": mo(0.4, mang("yen", "M12 22.6667C8.4128 22.6667 5.0872 20.8796 3.1041 17.8855 2.7995 17.4252 2.9244 16.8048 3.3853 16.5 3.8463 16.194 4.466 16.3209 4.7708 16.7812 6.3828 19.2141 9.0859 20.6667 12 20.6667 16.7787 20.6667 20.6667 16.7787 20.6667 12 20.6667 7.2213 16.7787 3.3333 12 3.3333 9.086 3.3333 6.3841 4.7859 4.7708 7.2195 4.4661 7.6784 3.8451 7.8048 3.3853 7.5 2.9244 7.1953 2.7993 6.5743 3.1041 6.1139 5.0885 3.1204 8.414 1.3333 12 1.3333 17.8815 1.3333 22.6667 6.1185 22.6667 12 22.6667 17.8815 17.8815 22.6667 12 22.6667Z", 2) + V.net(2)) + mang("yen", "M9.96 15.6267C9.5693 16.0173 9.5693 16.6507 9.96 17.0413 10.1547 17.236 10.4107 17.3347 10.6667 17.3347 10.9227 17.3347 11.1787 17.2373 11.3733 17.0413L15.7067 12.708C16.0973 12.3174 16.0973 11.684 15.7067 11.2933L11.3733 6.96C10.9827 6.5693 10.3493 6.5693 9.9587 6.96 9.568 7.3507 9.568 7.984 9.9587 8.3747L12.5853 11.0013H2.3333C1.7813 11.0013 1.3333 11.4493 1.3333 12.0013 1.3333 12.5533 1.7813 13.0013 2.3333 13.0013H12.5853L9.9587 15.628 9.96 15.6267Z") + A.net(1),
  },
};
