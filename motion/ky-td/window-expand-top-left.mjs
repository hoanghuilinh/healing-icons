import { gon } from "../ky/window-expand-bottom-right.mjs";
import { lanDa } from "../ky/window-expand-top-left.mjs";
export default {
  y: "Tảng đá lăn đuổi: mũi tên vọt chạy trước tới góc phòng, tảng đá lăn lông lốc nửa vòng theo sau, dồn mũi tên kẹt cứng vào góc, húc mảnh khung bật tung làm cả phòng chao nghiêng, rồi đá lăn ngược về chỗ, lúc lắc một cái mới yên",
  ...gon(lanDa(1080, { khe: 0.8,
    di: "145S -1, 185L -1, 475S 4.8, 590L 4.8, 860S -.5, 1010S 0", lan: "145S 20, 185L 20, 475S -180, 590L -180, 860S 14, 1010S 0",
    khung: "272L 0, 330O 1, 335L 1, 465O 3.6, 600L 3.6, 810S -.4, 950S 0",
    h: { tx: "440L 0, 545O -1.3, 600L -1.3, 800S .3, 950S 0", r: "440L 0, 545O -8, 600L -8, 800S 2.5, 960S 0" },
    ten: { mui: "135S -1, 165L -1, 300O 3.2, 350L 3.2, 480O 7.6, 600L 7.6, 860S -.5, 1010S 0", duoi: "135S -.9, 170L -.9, 330O 2.6, 600L 2.6, 880S -.5, 1020S 0", cup: "165L 0, 300O -5, 370L -5, 500O 8, 600L 8, 800S 0" },
  })),
};
