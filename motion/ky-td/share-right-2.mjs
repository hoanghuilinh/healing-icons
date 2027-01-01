import { muiHop, veMuiHop } from "../ky/share-left-2.mjs";
import { GOC } from "../ky/share-right-2.mjs";
const DUR = 1250, B = muiHop(DUR, {
  hop: {
    r: "300S 38, 366.667L 38, 450S 28, 541.667F 46, 666.667L 46, 850F -6, 916.667O -5, 1016.667F 0", ty: "300S -.6, 366.667L -.6, 450S -2.6, 541.667F .6, 666.667L .6, 850F 0", tx: "300S -1.6, 366.667L -1.6, 450S -2, 541.667F -1.6, 666.667L -1.6, 850F -1, 1016.667F 0",
  },
  mui: {
    r: "300S 30, 366.667L 30, 450S 21, 483.333L 21, 566.667S 32, 666.667L 32, 850S -5, 950S -4, 1033.333S 0", tx: "300S -.4, 366.667L -.4, 450S -1, 516.667F 3.2, 666.667L 3.2, 850S .1, 1033.333S 0", ty: "300S .2, 366.667L .2, 450S -2, 483.333L -2, 541.667F 2.4, 666.667L 2.4, 850S -.5, 950S -.5, 1033.333S 0",
  },
  than: { lung: "300S 10, 450S 14, 533.333F -8, 666.667L -8, 850S 0", duoi: "300S 30, 450S 50, 550F -30, 666.667L -30, 850S 24, 966.667S -14, 1100S 0", co: "300S -.06, 450S -.1, 533.333F .12, 666.667L .12, 833.333S 0" },
  vach: { day: "1000L 0, 1066.667O 1.1, 1150S -.2, 1216.667S 0", doi: "1000L 0, 1066.667O .7, 1150S 0", ben: "1000L 0, 1066.667O .7, 1150S 0" },
}, { h: -1, goc: [12, 12] });
export default {
  y: "Dốc ngược xô xuống mà mũi tên còn mắc lại, xô nhấc lên xóc mạnh thêm một nhát, mũi tên mới tuột văng hẳn ra ngoài, xô nhẹ bẫng bật ngược đứng dậy quá đà, chống trên một góc rồi ngồi phịch xuống",
  spec: B.spec, ve: veMuiHop(B, GOC, -1),
};
