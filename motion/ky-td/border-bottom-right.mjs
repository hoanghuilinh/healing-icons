import { khau } from "../ky/border-bottom-right.mjs";
import { quayVot } from "../ky/subscription.mjs";
export default {
  y: "Mũi khâu: vạch là sợi chỉ, đầu chỉ rụt lại lấy đà rồi cả sợi luồn xuôi cạnh phải, quặt góc ra cạnh đáy, chạy trọn một vòng qua từng lỗ kim, lỗ nào chỉ vừa tuột khỏi thì văng bật ra ngoài ô rồi về, tới nơi đầu chỉ lao vút quá góc kéo căng cả mảnh vải, rồi co về",
  ...khau(1060, `125S -2.5, 150L -2.5, ${quayVot(150, -2.5, 690, 72.7, 0.2, 0.4)}, 735L 72.7, 900S 65.9, 990S 66.6667`, { du: 7, nay: 1.2, vang: 1.2, thu: "610L 0, 705O 1.15, 745L 1.15, 890S -.4, 990S 0" }),
};
