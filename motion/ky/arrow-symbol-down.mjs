import { spec } from "./_dung.mjs";
import { tenManh, veManh } from "./arrow-down-to-line.mjs";
// ===== Gốc của họ arrow-symbol-*: mũi cong như hai cánh, thân là lớp màu 2 =====
/** mui: đỉnh mũi, huong: hướng chỉ (dài 1). Mốc dùng thẳng tenManh: cup dương là hai cánh khép (tới 22), âm là xoè; lech: hai cánh gật một bên. them: toi, khuc như tenManh. */
export const hinhCong = (mui, huong, them = {}) => ({ mui, huong, dai: 16.6667, toi: 22, canh: (17 / 3) * Math.SQRT2, ...them });
/** Bốn style: như veManh nhưng hai cánh là đường cong của bộ symbol. than, dau: đường gốc bản tô [fill, fill-duo]. */
export const veCong = (H, ten) => {
  const [dx, dy] = H.huong, so = (n) => +n.toFixed(4), p = (f, v) => `${so(H.mui[0] + f * dx - v * dy)} ${so(H.mui[1] + f * dy + v * dx)}`, w = H.canh * Math.SQRT1_2, M = p(0, 0), c = (v) => `C${M} ${p(-3.944, v)} `;
  const doi = (s) => s.replaceAll(`M${p(-w, -w)}L${M}L${p(-w, w)}`, `M${p(-w, -w)}C${p(-3.944, -1)} ${M} ${M}${c(1)}${p(-w, w)}`).replaceAll(`M${M}L${p(-w, -w)}`, `M${M}${c(-1)}${p(-w, -w)}`).replaceAll(`M${M}L${p(-w, w)}`, `M${M}${c(1)}${p(-w, w)}`);
  return Object.fromEntries(Object.entries(veManh(H, ten)).map(([k, s]) => [k, doi(s)]));
};
// ===== arrow-symbol-down =====
export const HINH = hinhCong([12, 20.3333], [0, 1]);
export const TEN = { than: ["M12 21c-.552 0-1-.448-1-1V3.6667c0-.552.448-1 1-1s1 .448 1 1V20c0 .552-.448 1-1 1Z", "M12 21C11.448 21 11 20.552 11 20V3.6667C11 3.1147 11.448 2.6667 12 2.6667 12.552 2.6667 13 3.1147 13 3.6667V20C13 20.552 12.552 21 12 21Z"], dau: ["M12.0013 21.3307h-.0067c-.456-.0027-.852-.3093-.964-.752-.036-.136-.964-3.468-5.044-4.9733-.5187-.192-.7827-.7667-.592-1.284.1933-.5173.7653-.7827 1.2853-.592 2.8267 1.0427 4.4373 2.8267 5.32 4.2413.8827-1.4147 2.4933-3.1973 5.32-4.2413.524-.1907 1.0933.0747 1.2853.592.1907.5187-.0747 1.0933-.592 1.284-4.0813 1.5053-5.008 4.8387-5.0453 4.9787-.116.4387-.5133.7467-.9667.7467Z", "M12.0013 21.3307H11.9947C11.5387 21.328 11.1427 21.0213 11.0307 20.5787 10.9947 20.4427 10.0667 17.1107 5.9867 15.6053 5.468 15.4133 5.204 14.8387 5.3947 14.3213 5.588 13.804 6.16 13.5387 6.68 13.7293 9.5067 14.772 11.1173 16.556 12 17.9707 12.8827 16.556 14.4933 14.7733 17.32 13.7293 17.844 13.5387 18.4133 13.804 18.6053 14.3213 18.796 14.84 18.5307 15.4147 18.0133 15.6053 13.932 17.1107 13.0053 20.444 12.968 20.584 12.852 21.0227 12.4547 21.3307 12.0013 21.3307Z"] };
const DUR = 900;
export default {
  y: "Hai cánh mũi khép lại như ô gập trong lúc mũi tên nhấc lên, lao thẳng xuống với cánh khép nhọn, rồi cánh bật bung rộng hãm khựng lại, thân dồn xuống, nhún một cái và cánh cụp về",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "183.333S -2.6, 216.667L -2.6, 383.333F 2.2, 420O 2.5, 520L 2.4, 680S -.5, 820S 0", duoi: "183.333S -1, 216.667L -1, 383.333F .4, 450O 5.6, 540S 4.4, 700S -.7, 830S 0", cup: "183.333S 20, 375L 21, 466.667S -17, 530L -16, 690S 4, 830S 0",
    }),
  }, { tron: true }),
  ve: veCong(HINH, TEN),
};
