import { mimMoi, veMoi } from "../ky/reduce-2.mjs";
const DUR = 1050, B = mimMoi(DUR, {
  mim: "183.333L 0, 300S 1, 616.667L 1, 700O -.9, 766.667L -.9, 866.667S .2, 966.667S 0", lech: "300L 0, 416.667S -3, 433.333L -3, 583.333S 3, 616.667L 3, 683.333S 0",
  mui: { ty: "133.333S -.6, 183.333F .9, 300S 1.85, 616.667L 1.85, 700O -2.5, 766.667S -2.8, 916.667S .3, 1000S 0", tx: "300L 0, 416.667S -3, 433.333L -3, 583.333S 3, 616.667L 3, 766.667S 0" },
});
export default {
  y: "Bặm môi: hai mũi ấn cho hai môi cong mím sát nhau rồi cùng miết chỗ mím sang trái, miết ngược sang phải như thoa đều son, xong môi bật phồng ra đánh chụt, hất hai mũi văng ra xa rồi rơi về chỗ",
  spec: B.spec, ve: veMoi(B.nac),
};
