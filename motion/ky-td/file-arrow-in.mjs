import { spec } from "./_td.mjs";
import goc, { trangHo, tenNgang } from "../ky/file-arrow-in.mjs";
import { gap } from "../ky/file.mjs";
const DUR = 1000;
export default {
  y: "Mép trang mở rộng, mũi tên lùi hẳn ra cửa lấy đà rồi lao vút vào giữa trang, hất cả trang giấy bay ngả sang phải nhổm khỏi mặt bàn, góc giấy gập bật tung vẫy hai nhịp, trang rơi về chao nhẹ rồi yên",
  spec: spec(DUR, {
    ...tenNgang([[175, "O", -4.1, -3], [215, "L", -4.1, -3], [355, "F", 2.8, 2.8], [460, "O", 4.8, 4.8], [505, "L", 4.8, 4.8], [715, "G", -0.8, -0.8], [870, "G", 0, 0]]),
    ...trangHo("12.6667 22.6667", { r: "175O -4, 290L -4, 460O 11, 505L 11, 705G -3, 870G 0", tx: "175O -.4, 290L -.4, 460O 1, 505L 1, 705G -.2, 870G 0", ty: "310L 0, 455O -.8, 500L -.8, 640F 0", sx: "290L 1, 350F .97, 470O 1" }, [[130, "O", 3.15], [590, "L", 3.15], [780, "G", 0]]),
    ...gap(DUR, "310L 1, 420O .55, 530G 1.12, 645G .55, 780G 1.1, 910G 1"),
  }, { tron: true }),
  ve: goc.ve,
};
