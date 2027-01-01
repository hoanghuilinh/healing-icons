import { spec } from "./_td.mjs";
import goc, { canhCung } from "../ky/arrows-expand-diagonal-3.mjs";
const DUR = 1150;
export default {
  y: "Thân oằn hẳn về một bên như cánh cung, buông ra thì lật phựt sang bên kia, rồi mới bật thẳng ném hai mũi ra ngoài khung, thân rung bần bật như dây đàn, hai mũi lắc theo, xong thu về chỗ",
  spec: spec(DUR, canhCung(DUR, "166.67S 30, 200L 30, 300S -30, 350L -30, 433.33S 13, 483.33S -12, 533.33S 10, 583.33S -8, 633.33S 5, 683.33S -2.5, 750S 0", "166.67S -.6, 200L -.6, 300S 0, 350L 0, 450F 5.6, 516.67O 6.6, 600S 7.4, 633.33L 7.4, 860S -.7, 1030S 0", { k: 0.35 }), { tron: true }),
  ve: goc.ve,
};
