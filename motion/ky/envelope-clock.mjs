import { spec, mang, khoet } from "./_dung.mjs";
import { biHich, phongBi, HO_TRON } from "./envelope-ban.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như calendar-clock. Mép phải và đáy dấu chạm 24: giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng giờ gửi thì mặt đồng hồ giật nảy lên hích phong bì ngả ra, nắp thư hé rồi khép",
  spec: spec(1000, {
    dau: { o: "18.6667 18.6667", s: "110O .9, 310G 1, 560L 1, 665O 1.04, 710G 1.04, 830G .98, 930G 1", r: "560L 0, 665O 10, 710G 10, 830G -2, 930G 0", tx: "110O -.1333, 310G -.16, 560L -.16, 665O -.3867, 710G -.3867, 830G -.16, 994L -.16, 999L 0", ty: "110O .2667, 310G -.16, 560L -.16, 665O -1.0667, 710G -1.0667, 830G -.08, 930G -.16, 994L -.16, 999L 0" },
    phut: { o: "18.6667 18.6667", up: "dau", r: "110O -20, 600S 364, 770G 360" },
    gio: { o: "18.6667 18.6667", up: "dau", r: "110G -35, 600S 4, 770G 0" },
    ...biHich(565),
  }, { tron: true }),
  ve: phongBi({
    y: 10.8936, x: 10.3947, ho: HO_TRON,
    phu: (c) => khoet(kim("gio", "M18.6667 18.6667L20.8255 19.5533") + kim("phut", "M18.6667 18.6667V16.3333"), mang("dau", "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", c), "t"),
  }),
};
