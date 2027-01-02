import { quayVot } from "../ky/subscription.mjs";
import { truotTrang } from "../ky/carousel.mjs";
export default {
  y: "Trượt đúng một trang: cả băng bị kéo ngược sang phải, rồi vuốt mạnh sang trái, tấm giữa văng ra ngoài khung rồi nép vào làm tấm bên trái, tấm bên phải nở ra chạy vào giữa, tấm trái cũ khuất đi và một tấm mới ló vào từ bên phải, trôi quá tay rồi khớp lại",
  ...truotTrang(940, `125S -.22, 145L -.22, ${quayVot(145, -0.22, 545, 1.25, 0.2, 0.42)}, 740S .955, 870S 1`, { chung: -1.7, ben: 0.9, ra: 3 }),
};
