import { spec } from "./_td.mjs";
import goc, { kinhTru } from "../ky/database-search.mjs";
const DUR = 1000;
export default {
  y: "Kính lúp văng ra lấy đà rồi lia một vòng rộng dọc bên hông trụ từ đáy lên tận mặt đĩa để dò, kính soi tới tầng nào thì tầng đó nhô bật lên rồi hạ xuống khi kính đi qua, kính lượn về áp lại chỗ cũ",
  spec: spec(DUR, kinhTru(DUR, { T0: 140, T1: 680, len: [6.1, -8.4], vao: [1.5, -0.4], ra: 0.7, buong: 50, da: "130O 1.7, 330G 0, 680L 0, 770G .4, 900G 0" },
    { r: "130O -14, 320G 0, 560L 0, 690G -8, 800G 2, 920G 0", s: "130O .86, 330G 1.12, 520L 1.12, 690G .93, 800G 1.02, 920G 1" },
    { day: "190L 0, 295O -2.2, 455S .5, 580G 0", giua: "265L 0, 370O -2.8, 550S .7, 690G 0", dia: "335L 0, 445O -4, 660S 1, 820G 0" }), { tron: true }),
  ve: goc.ve,
};
