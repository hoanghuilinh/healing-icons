import { phimRang, vePhimCo } from "../ky/gear-4.mjs";
import { theoRang } from "../ky/gear-arrow-right.mjs";
export default {
  y: "Phím răng bản tự do: ngón tay lướt ấn tám răng thụt hết vào vành, bánh bị ép co lại, rồi cả tám răng bắn dài ra như tia, bánh quay phắt đúng một răng với tám răng dài, răng thu về và khớp lại",
  spec: phimRang(1050, {
    luc: (i) => 33.333 + i * 41.667, bat: 466.667, co: [482, 716],
    ra: "466.667L 0, 483.333L .8, 566.667O 4.1, 633.333L 3.9, 766.667G 0, 866.667S .15, 933.333S 0",
    vo: { deu: 45, r: theoRang(8, "383.333L 0, 466.667S -.25, 700S 1.08, 800S .96, 900S 1", 1050), tx: "133.333S -1.6, 200S -1.1, 300S 1.2, 383.333S 1.2, 450S 0", ty: "66.667S 1.4, 216.667S -1.5, 333.333S .4, 400S 1.1, 450S 0", s: "383.333L 1, 450S .88, 466.667L .88, 550O 1.035, 700S .98, 833.333S 1" },
  }),
  ve: vePhimCo,
};
