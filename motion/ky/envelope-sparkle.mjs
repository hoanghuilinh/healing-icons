import { spec, mang } from "./_dung.mjs";
import { biHich, phongBi } from "./envelope-ban.mjs";
const DOM = "M17.4873 13.5381L15.5928 12.9072L14.9615 11.0127C14.8594 10.707 14.5728 10.5 14.2501 10.5C13.9274 10.5 13.6407 10.707 13.5387 11.0127L12.9074 12.9072L11.0129 13.5381C10.7067 13.6406 10.5002 13.9268 10.5002 14.25C10.5002 14.5732 10.7067 14.8594 11.0129 14.9619L12.9074 15.5928L13.5387 17.4873C13.6408 17.793 13.9274 18 14.2501 18C14.5728 18 14.8595 17.793 14.9615 17.4873L15.5928 15.5928L17.4873 14.9619C17.7935 14.8594 18 14.5732 18 14.25C18 13.9268 17.7935 13.6406 17.4873 13.5381Z";
// Đốm to nhất lúc đang chéo góc (bốn cánh chỉ vào khoảng trống), nên bùng mạnh mà không chạm hai đầu nét. Mép phải và đáy chạm 18: giữ lùi vào 0,1 tới sát lúc hết.
const XOAY = "160O -18, 190G -18, 390S 93, 440G 96, 590G 88, 720G 90", DX = "160O -.1, 190G -.1, 265G -.25, 440L -.25, 590G -.1, 854L -.1, 859L 0", DY = "160O -.1, 190G -.1, 265G -.25, 440L -.25, 590G -.1, 854L -.1, 859L 0";
const ho = (part, w) => `<path data-part="${part}" fill="#000" stroke="#000" stroke-width="${w}" stroke-linejoin="round" d="${DOM}"/>`;
export default {
  y: "Đốm sáng thu nhỏ xoay ngược rồi bùng lên xoay một phần tư vòng, ánh loé hích phong bì ngả ra, nắp thư hé lên, sáng dịu thì phong bì rơi về khép lại",
  spec: spec(860, {
    dom: { o: "14.25 14.25", deu: 90, s: "160O .5, 190G .5, 300S 1.18, 350G 1.02, 440G 1.02, 590G .95, 720G 1", r: XOAY, tx: DX, ty: DY },
    // Lỗ quanh đốm ở Fill Duo thu ít hơn đốm, để lúc đốm nhỏ khe vẫn đủ rộng; thêm một lỗ đi theo thân để góc thân không lòi ra.
    khe: { o: "14.25 14.25", deu: 90, s: "160O .72, 190G .72, 300S 1.18, 350G 1.02, 440G 1.02, 590G .95, 720G 1", r: XOAY, tx: DX, ty: DY },
    ...biHich(230),
  }, { tron: true }),
  ve: phongBi({ y: 9.01401, x: 8.2929, ho: ho("khe", 3) + ho("than", 2.7), phu: (c) => mang("dom", DOM, c) }),
};
