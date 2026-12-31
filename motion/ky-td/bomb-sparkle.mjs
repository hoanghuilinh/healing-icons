import { spec } from "./_td.mjs";
import goc, { ngoiChay } from "../ky/bomb-sparkle.mjs";
const DUR = 1120;
export default {
  y: "Tia lửa cháy lùi dọc ngòi về phía quả bom, bom căng phồng to dần rồi nén rúm lại, tia lửa chớp tắt và đốm lớn nổ bung văng ra góc, hất cả quả bom bật ngả lên phía trái rồi rơi xuống, ngòi mọc lại",
  spec: spec(DUR, {
    than: { o: "9.3333 12.6667", s: "160O .94, 440S 1.15, 525S .86, 550L .86, 670O 1.03, 780G 1, 860F 1.02, 890O .95, 1010G 1", tx: "160O .2, 440S .8, 525S .9, 550L .9, 675O -1.2, 720L -1.2, 880G .1, 1010G 0", ty: "160O .7, 440S 0, 525S 2.6, 550L 2.6, 680O -3.4, 715L -3.4, 870F .5, 1020G 0", r: "160O 3, 440S 6, 525S 9, 550L 9, 680O -20, 720L -20, 890G 2, 1020G 0" },
    ...ngoiChay(DUR, "60L 0, 495S .6, 710L .6, 980G 0", { op: "0L 0, 15L 0, 16L 1, 615L 1, 616L 0", s: "0L .2, 15L .2, 130O .75, 210S .55, 290S .72, 370S .55, 440S .68, 495S .5, 550O .62, 615F .1" }),
    lon: { o: "16.6667 18", deu: 90, s: "170O .8, 515G .5, 540L .5, 670S 1.4, 725L 1.4, 890G .94, 1020G 1", r: "170L 0, 515G -30, 535L -30, 760S 95, 900G 89, 1020G 90", tx: "400L 0, 525S 1, 548L 1, 690S 2.9, 735L 2.9, 940G 0", ty: "400L 0, 525S 1.3, 548L 1.3, 690S 1.2, 725L .9, 900G 0" },
    nho: { o: "9.8333 10.8333", up: "than", deu: 90, s: "440G .65, 560L .65, 700S 1.3, 760L 1.3, 910G .95, 1030G 1", r: "440G -25, 550L -25, 780S 95, 920G 90" },
    cham: { o: "7 15.6667", up: "than", s: "460G .65, 600L .65, 745S 1.4, 790L 1.4, 940G .95, 1040G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
