import { spec } from "./_td.mjs";
import { pip } from "../ky/pict-in-pict-bottom-left.mjs";
import goc, { G } from "../ky/pict-in-pict-top-left.mjs";
const DUR = 1150;
export default {
  y: "Mũi tên lùi sâu rồi chọc hếch một cú trời giáng vào đáy bức tranh treo đinh, tranh quay tít trọn một vòng quanh cái đinh, vung cả ra ngoài khung, qua đáy còn đung đưa vài nhịp nhỏ dần rồi treo ngay ngắn",
  spec: spec(DUR, pip(DUR, G, {
    cua: { o: "5.2 5.2", deu: 360, r: "183.33L 0, 650S -370, 800S -353, 933.33S -363, 1066.67S -360", tx: "216.67L 0, 350S -.5, 483.33L -.5, 650S 0", ty: "216.67L 0, 350S -.5, 483.33L -.5, 650S 0" },
    ten: {
      x: "133.33S .6, 166.67L .6, 283.33S -3.2, 366.67L -3.2, 533.33G .2, 700G 0", y: "133.33S .6, 166.67L .6, 283.33S -.2, 366.67L -.2, 533.33G .2, 700G 0",
      ngan: "133.33S 2, 166.67L 2, 283.33S -.2, 366.67L -.2, 533.33G .4, 700G 0", r: "166.67L 0, 283.33S 10, 366.67L 10, 533.33G -3, 700G 0", cup: "133.33S -8, 166.67L -8, 266.67O 7, 483.33G 0",
    },
    khung: { o: "12 12", tx: "216.67L 0, 333.33O .9, 450L .9, 633.33G -.3, 800G 0", ty: "216.67L 0, 333.33O .9, 450L .9, 633.33G -.3, 800G 0", r: "216.67L 0, 350O 4, 450L 4, 633.33G -3, 783.33S 1, 916.67S 0" },
  }), { tron: true }),
  ve: goc.ve,
};
