import { hopTen } from "../ky/square-arrow-down.mjs";
import goc, { HINH } from "../ky/square-arrow-down-left.mjs";
export default {
  y: "Hộp là con xúc xắc: mũi tên rút vào giữa, hộp trượt sang phải lấy đà rồi lật lăn trên một góc sang trái đúng một mặt, mũi vẫn giữ hướng, hộp đổ phịch thì mũi phóng cắm vào góc đánh cạch xô hộp trượt thêm, rồi hộp nhảy lùi về chỗ",
  spec: hopTen(1100, HINH, {
    root: { o: "12 12", tx: "11S 4.8, 14L 4.8, 29S -4, 32L -4, 36O -5.4, 41L -5.4, 57S .3, 64S 0", ty: "14L 0, 22S -3, 29F .6, 33S 0, 41L 0, 49O -1.8, 57F 0" },
    hop: { o: "12 12", deu: 90, r: "11S 9, 14L 9, 29S -93, 33S -90, 41L -90, 49O -86, 57F -90" },
    ten: { mui: "11S -2.8, 27L -2.8, 33F 1.9, 41L 1.7, 55S -.3, 63S 0", duoi: "11S .4, 27L .4, 30F .5, 35O 1.9, 41L 1.7, 55S -.3, 63S 0", cup: "11S 4, 27L 4, 33F 0, 35O -6, 45S 0" },
  }),
  ve: goc.ve,
};
