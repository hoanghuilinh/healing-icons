import { spec } from "./_td.mjs";
import goc, { lanTrang } from "../ky/moon-cloud.mjs";
const DUR = 1000;
export default {
  y: "Trăng nhích sang phải lấy đà rồi lăn tuột qua lưng mây sang hẳn bên trái, mây trôi ngược sang phải để lộ gần trọn vầng trăng, rồi trăng lăn về và mây trôi về chỗ",
  spec: spec(DUR, lanTrang(DUR, { tx: "160O 1.6, 480G -7, 530L -7, 790G .6, 930G 0", ty: "160O .3, 330G -1.4, 480G -.4, 530L -.4, 670G -1, 790G 0", r: "160O 10, 480G -38, 530L -38, 790G 4, 930G 0" }, { tx: "160O -1.4, 490G 3.2, 540L 3.2, 800G -.3, 940G 0", sx: "160O .97, 320G 1.03, 490G .99, 800G 1", sy: "160O 1.03, 320G .92, 490G 1.03, 800G 1" }), { tron: true }),
  ve: goc.ve,
};
