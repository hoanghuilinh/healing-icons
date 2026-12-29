import { spec, net } from "./_dung.mjs";
import { biHich, phongBi } from "./envelope-ban.mjs";
// Dấu trừ là một nét liền: d rút một đầu, tx dời đúng nửa phần đã rút nên luôn co và dài ra quanh tâm, độ dày và đầu tròn không đổi.
const TRU = "M16.25 13.75H11.25";
const ho = (part, w) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" d="${TRU}"/>`;
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra hai phía, hích phong bì ngả ra, nắp thư hé lên, rồi dấu dịu lại và phong bì rơi về khép lại",
  spec: spec(840, {
    tru: { o: "13.75 13.75", d: "160O .52, 200G .52, 390O 0", tx: "160O -1.3, 200G -1.3, 390O 0", sx: "200G 1, 390O 1.1, 450G 1.1, 620G .98, 740G 1", ty: "160O .35, 200G .35, 390O -.6, 450G -.6, 620G .08, 740G 0" },
    ...biHich(245),
  }, { tron: true }),
  // Lỗ quanh dấu ở Fill Duo có thêm một bản đi theo thân, để lúc dấu ngắn góc thân không lòi ra.
  ve: phongBi({ y: 10.75, x: 8.4337, ho: ho("tru", 4.5) + ho("than", 4.2), phu: (c) => net("tru", TRU, c) }),
};
