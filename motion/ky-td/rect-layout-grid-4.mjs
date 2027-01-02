import { keoRem } from "../ky/rect-layout-grid-4.mjs";
export default {
  y: "Kéo rèm trên ray: đầu rèm nhích sang phải lấy đà rồi bị kéo phăng dọc ray sang trái, thân rèm căng gió cong lại, chân rèm văng theo quét vào vách trái hất cả hộp bay sang trái, kênh lên, rèm đu về kéo hộp rơi lại chỗ cũ, lố một chút rồi buông thẳng",
  ...keoRem(1000, {
    dau: "140S 1.5, 180L 1.5, 390G -8.7, 540L -8.7, 760S .6, 890S 0", chan: "180S 1.2, 210L 1.2, 430S -10.1, 530L -10.1, 815S .9, 940S 0", bung: "185L 0, 285S 1.8, 405S 0, 460S -.5, 570S 0, 680S -1.2, 820S 0",
    khung: { o: "4 20.3333", tx: "400L 0, 515O -2.9, 555L -2.9, 750S .7, 880S 0", r: "400L 0, 515O -7, 555L -7, 735S 1, 870S 0" },
  }),
};
