import { spec } from "./_td.mjs";
import { vongNganh, quay } from "../ky/play-rotate-clockwise.mjs";
import goc, { MA, MB } from "../ky/power-lightning.mjs";
const DUR = 1200, TOAC = (h) => `450L 0, 533.333O ${3 * h}, 633.333L ${3 * h}, 866.667S ${-0.25 * h}, 1000S 0`, rut = "133.333S .05, 616.667L .05, 783.333S 0";
export default {
  y: "Nhát sét đầu giật hai cung quay ngược kim cho khe hở dựng đứng, nhát sau dài vọt ra ngoài cả đỉnh lẫn đáy, nổ toác hai cung văng ra hai bên, rồi hai cung vừa quay nốt vòng vừa bị hút chập lại",
  spec: spec(DUR, {
    ...vongNganh(DUR, {
      vong: { r: quay(DUR, [[0, 133.333, 0, 10, 60, 60], [216.667, 350, 10, -109, 10, 33], [350, 416.667, -109, -100, 33, 33], [600, 883.333, -100, -363, 50, 70], [883.333, 1000, -363, -360, 50, 50]]) },
      // Hai cung dạt theo trục riêng; lúc vòng ở -100 độ thì trục ấy nằm ngang.
      cung: { ca: { mui: MA, rut, ty: TOAC(-1) }, cb: { mui: MB, rut, ty: TOAC(1) } },
    }),
    // Nền giãn theo đúng hướng hai cung dạt, để không lộ thành đĩa rời.
    nen: { o: "12 12", up: "vong", sy: "450L 1, 533.333O 1.31, 633.333L 1.31, 866.667S .975, 1000S 1" },
    set: {
      o: "12 12", sy: "133.333S .72, 166.667L .72, 233.333F 1.05, 300L 1.05, 416.667S .66, 433.333L .66, 516.667G 1.78, 566.667L 1.78, 683.333S 1.02, 816.667S .96, 983.333S 1", sx: "133.333S 1.12, 166.667L 1.12, 233.333F .97, 300L .97, 416.667S 1.2, 433.333L 1.2, 516.667F 1.05, 566.667L 1.05, 700S .98, 816.667S 1.03, 983.333S 1",
      ty: "133.333S -1.9, 166.667L -1.9, 233.333F .4, 300L .4, 416.667S -2.6, 433.333L -2.6, 516.667F 0, 600L 0, 800S -.2, 950S 0", r: "133.333S 8, 166.667L 8, 233.333F 0, 300L 0, 416.667S -12, 433.333L -12, 516.667F 0, 600L 0, 800S 3, 950S 0",
    },
  }, { tron: true }),
  ve: goc.ve,
};
