import { spec, mang } from "./_dung.mjs";
import { biHich, phongBi } from "./envelope-ban.mjs";
const DOM = "M23.3164 18.0508L20.7904 17.2096L19.9487 14.6836C19.8125 14.276 19.4304 14 19.0001 14C18.5699 14 18.1876 14.276 18.0516 14.6836L17.2099 17.2096L14.6839 18.0508C14.2756 18.1875 14.0003 18.5691 14.0003 19C14.0003 19.4309 14.2756 19.8125 14.6839 19.9492L17.2099 20.7904L18.0516 23.3164C18.1877 23.724 18.5699 24 19.0001 24C19.4304 24 19.8127 23.724 19.9487 23.3164L20.7904 20.7904L23.3164 19.9492C23.7247 19.8125 24 19.4309 24 19C24 18.5691 23.7247 18.1875 23.3164 18.0508Z";
// Đốm to nhất lúc đang chéo góc (bốn cánh chỉ vào khoảng trống), nên bùng mạnh mà không chạm hai đầu nét. Mép phải và đáy chạm 24: giữ lùi vào 0,1 tới sát lúc hết.
const XOAY = "160O -18, 190G -18, 390S 93, 440G 96, 590G 88, 720G 90", DX = "160O -.1333, 190G -.1333, 265G -.3333, 440L -.3333, 590G -.1333, 854L -.1333, 859L 0", DY = "160O -.1333, 190G -.1333, 265G -.3333, 440L -.3333, 590G -.1333, 854L -.1333, 859L 0";
const ho = (part, w) => `<path data-part="${part}" fill="#000" stroke="#000" stroke-width="${w}" stroke-linejoin="round" d="${DOM}"/>`;
export default {
  y: "Đốm sáng thu nhỏ xoay ngược rồi bùng lên xoay một phần tư vòng, ánh loé hích phong bì ngả ra, nắp thư hé lên, sáng dịu thì phong bì rơi về khép lại",
  spec: spec(860, {
    dom: { o: "19 19", deu: 90, s: "160O .5, 190G .5, 300S 1.18, 350G 1.02, 440G 1.02, 590G .95, 720G 1", r: XOAY, tx: DX, ty: DY },
    // Lỗ quanh đốm ở Fill Duo thu ít hơn đốm, để lúc đốm nhỏ khe vẫn đủ rộng; thêm một lỗ đi theo thân để góc thân không lòi ra.
    khe: { o: "19 19", deu: 90, s: "160O .72, 190G .72, 300S 1.18, 350G 1.02, 440G 1.02, 590G .95, 720G 1", r: XOAY, tx: DX, ty: DY },
    ...biHich(230),
  }, { tron: true }),
  ve: phongBi({ y: 12.0187, x: 11.0572, ho: ho("khe", 4) + ho("than", 3.6), phu: (c) => mang("dom", DOM, c) }),
};
