import { spec, mang, khoet } from "./_dung.mjs";
import { biHich, phongBi, HO_TRON } from "./envelope-ban.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như calendar-clock. Mép phải và đáy dấu chạm 18: giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng giờ gửi thì mặt đồng hồ giật nảy lên hích phong bì ngả ra, nắp thư hé rồi khép",
  spec: spec(1000, {
    dau: { o: "14 14", s: "110O .9, 310G 1, 560L 1, 665O 1.04, 710G 1.04, 830G .98, 930G 1", r: "560L 0, 665O 10, 710G 10, 830G -2, 930G 0", tx: "110O -.1, 310G -.12, 560L -.12, 665O -.29, 710G -.29, 830G -.12, 994L -.12, 999L 0", ty: "110O .2, 310G -.12, 560L -.12, 665O -.8, 710G -.8, 830G -.06, 930G -.12, 994L -.12, 999L 0" },
    phut: { o: "14 14", up: "dau", r: "110O -20, 600S 364, 770G 360" },
    gio: { o: "14 14", up: "dau", r: "110G -35, 600S 4, 770G 0" },
    ...biHich(565),
  }, { tron: true }),
  ve: phongBi({
    y: 8.1702, x: 7.796, ho: HO_TRON,
    phu: (c) => khoet(kim("gio", "M14 14L15.6191 14.665") + kim("phut", "M14 14V12.25"), mang("dau", "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8", c), "t"),
  }),
};
