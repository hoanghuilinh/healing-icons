import { spec, net, mang, khoet } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { netDen } from "./file.mjs";
import { oBo } from "./grid-empty-obj-bottom-left.mjs";
// ===== Thanh giằng: ô là cái thùng gỗ ọp ẹp đổ xiên thành hình bình hành, dấu tích là thanh chống chéo ở trong, choãi ra dựng thùng vuông vức lại. =====
const TICH = "M7.3333 12c1.1507 1.156 2.0493 2.4907 2.8 3.9493 1.7427-3.3213 3.92-5.9547 6.5333-7.8973", O = oBo([3.6667, 3.6667, 20.3333, 20.3333], 2.6667), DAC = oBo([2.6667, 2.6667, 21.3333, 21.3333], 3.6667);
/** do: thùng đổ nghiêng, độ (dương là nóc ngả sang phải); thap: cao còn bao nhiêu lần; tich: kênh riêng của dấu tích so với thùng, gốc ở khuỷu; them: kênh khác của thùng. Chân thùng lùi ngược nửa quãng nên thùng đổ tại chỗ. Mốc đếm bằng khung 60 Hz. */
export const giang = (dur, { do: nga, thap, tich, ...them }, lui = 0.5) => {
  const K = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k60(m)])), doi = (m, f) => m.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${+f(+v).toFixed(3) || 0}`);
  return spec(dur, { hop: { o: "12 21.3333", ...K({ k: doi(nga, (v) => -v), tx2: doi(nga, (v) => -18.667 * lui * Math.tan((v * Math.PI) / 180)), sy: thap, ...them }) }, tich: { o: "10.1333 15.9493", up: "hop", ...K(tich) } });
};
export const VE = {
  outline: net("tich", TICH, 2) + net("hop", O), "outline-duo": mang("hop", O, 2, 'opacity=".3"') + net("tich", TICH) + net("hop", O),
  fill: khoet(netDen("tich", TICH), mang("hop", DAC)), "fill-duo": mang("hop", DAC, 2, 'opacity=".4"') + net("tich", TICH),
};
export default {
  y: "Thanh giằng: cái thùng ọp ẹp đổ xiên dần sang phải thành hình bình hành, dấu tích bên trong bị ép xẹp theo, khựng lại, rồi choãi ra như thanh chống giật thùng vuông vức lại cái cộp, lố sang trái một chút rồi chắc chắn",
  spec: giang(900, {
    do: "4S -3, 11S 9, 13L 8, 20F 18, 25L 18, 34S -7, 42S 2.5, 50S 0", thap: "4S 1, 11S .97, 20F .9, 25L .9, 33S 1.03, 42S .99, 50S 1",
    tich: { k: "10L 0, 20S 3, 24S 7, 29L 7, 36S -2, 46S 0", s: "13L 1, 20S .95, 24S 1.02, 31L 1.02, 40S 1" },
  }),
  ve: VE,
};
