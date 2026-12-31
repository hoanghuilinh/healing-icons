import { spec } from "./_td.mjs";
import goc, { haiTo } from "../ky/files-2.mjs";
export default {
  y: "Hai tờ giấy nhấc bổng lên nghiêng ngược nhau, rơi xuống mặt bàn chạm bằng góc ngoài rồi đổ phẳng cho bằng đáy, bẹp ra, nẩy lên dỗ thêm một nhát nhỏ, rồi tờ sau bật vọt trở lên chỗ cao cũ",
  spec: spec(1080, haiTo(1080,
    { tx: "165S -2.6, 700L -2.6, 860G 0", ty: "165O -3, 205L -3, 390F 6.9, 440O 7.6, 530O 5.2, 625F 7.6, 670L 7.6, 850G -1.1, 990G 0", r: "165O -8, 205L -8, 390F -6, 440O 0, 530O 3, 625F 0", sx: "390L 1, 450O 1.06, 540G .98, 625F 1, 675O 1.04, 790G .98, 900G 1", sy: "390L 1.03, 450O .84, 540G 1.04, 625F 1, 675O .9, 790G 1.05, 940G 1" },
    { tx: "165S 2.6, 700L 2.6, 860G 0", ty: "165O -4.6, 195L -4.6, 335F -.5, 385O .2, 480O -2, 585F .2, 710L .2, 860G 0", r: "165O 8, 195L 8, 335F 6, 385O 0, 480O -3, 585F 0", sx: "335L 1, 395O 1.06, 490G .98, 585F 1, 635O 1.04, 760G 1", sy: "335L 1.03, 395O .85, 490G 1.04, 585F 1, 635O .91, 760G 1.02, 900G 1" },
    { sx: "20L 1, 130S .86, 700L .86, 870G 1", sy: "20L 1, 130S .92, 700L .92, 870G 1" }), { tron: true }),
  ve: goc.ve,
};
