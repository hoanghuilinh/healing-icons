import { spec } from "./_dung.mjs";
import { bepMui, hamMoc, hinhTam, tamGiac, vach } from "./caret-down.mjs";
import { veCoVach } from "./caret-down-to-line.mjs";
const D = 940;
export const TU = [[5.7573, 8.9987], [18.2427, 8.9987], [12, 18.8432]], VACH = [[4.3333, 3.6667], [19.6667, 3.6667]];
export const T = hinhTam(0, TU);
export default {
  y: "Tam giác treo dưới vạch đung đưa như quả lắc, trĩu nặng kéo vạch võng theo làm chính nó căng dài, rồi rứt ra rơi phịch, vạch được thả bật ngược lên",
  spec: spec(D, {
    ...tamGiac(D, T, "t", { o: "12 3.667", r: "130S -6, 300S 12, 410S 2, 500S -4, 700S 1, 860G 0", ty: "130S 0, 300S .5, 400S 1.5, 425L 1.5, 505F 2.4, 550L 2.4, 740S -.5, 890G 0" },
      bepMui({ sau: hamMoc("425L 0, 505F .9, 540L .9, 670S 0", D), xoe: hamMoc("320L 0, 415S -.3, 425L -.3, 505F .4, 540L .4, 670S 0", D), mui: hamMoc("320L 0, 415S -.9, 425L -.9, 505F 0", D) }), [319, 671]),
    ...vach(D, "v", VACH, 0, hamMoc("190L 0, 412S 1.7, 425L 1.7, 510O -1.45, 660S .5, 800G 0", D)),
  }, { tron: true }),
  ve: veCoVach({
    net: "M13.1267 19.5573 19.3693 9.7133C19.932 8.8253 19.2947 7.6653 18.2427 7.6653H5.7573C4.7067 7.6653 4.068 8.8253 4.6307 9.7133L10.8733 19.5573C11.3973 20.3827 12.6013 20.3827 13.1253 19.5573H13.1267Z",
    to: "M18.2427 6.6667H5.7573c-.8507 0-1.6347.4627-2.044 1.208s-.3827 1.656.0733 2.3747l6.2427 9.844c.4307.6787 1.1667 1.0827 1.9707 1.0827s1.54-.4053 1.9707-1.0827l6.2427-9.844c.4547-.7187.4827-1.6293.0733-2.3747s-1.1933-1.208-2.044-1.208Z",
  }, T, VACH),
};
