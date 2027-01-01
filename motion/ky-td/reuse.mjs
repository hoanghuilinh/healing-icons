import { gapThung, veThung } from "../ky/reuse.mjs";
const DUR = 1050, B = gapThung(DUR, {
  gap: "216.667S 25, 266.667L 25, 433.333S -17, 483.333L -17, 600S 5, 733.333S 0", mui: "216.667S -2.6, 266.667L -2.6, 433.333S -2.4, 533.333L -2.4, 633.333O 1.1, 683.333L 1.1, 800S 0", co: "216.667S 1.1, 433.333S 1.12, 483.333L 1.12, 616.667S 1",
  root: { o: "12 21.3333", ty: "483.333L 0, 616.667O -2.8, 650L -2.8, 783.333F .5, 900S 0" },
}, 0.55, 0.25);
export default {
  y: "Bóp thùng giấy hai bên: khung vuông xẹp xiên thành hình thoi dẹt, bị bóp ngược lại xẹp sang chéo bên kia, rồi bung phắt thành hình vuông căng cạnh, cả thùng bật nẩy lên cùng hai mũi tên vọt ra, rơi xuống rồi về chỗ",
  spec: B.spec, ve: veThung(B.nac),
};
