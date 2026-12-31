import { spec } from "./_td.mjs";
import goc, { lac } from "../ky/folder-2.mjs";
const DUR = 1080;
export default {
  y: "Bìa kín mít nén bẹp nín thở, phồng căng, rồi thứ bên trong húc mạnh làm cả bìa nhảy chồm sang phải, đập xuống góc lại nhảy chồm sang trái, rơi phịch xuống thở xì ra",
  spec: spec(DUR, {
    bia: lac(DUR, {
      sy: "160O .82, 205L .82, 320O 1.12, 455G 1.03, 480O .97, 590G 1.06, 730F 1, 795O .86, 930G 1.03, 1040G 1", sx: "160O 1.08, 205L 1.08, 320O 1, 455G 1.01, 480O 1.03, 590G 1, 730F 1, 795O 1.07, 930G .99, 1040G 1",
      goc: "225L 0, 360O 14, 455G 8, 600G -14, 730F 0", vat: "225L 0, 340O -5, 455G 0, 590G 5, 730F 0",
      dat: "225L 0, 355O -1.4, 455F 0, 590O -1.6, 730F 0", ngang: "225L 0, 360O 1, 455L .8, 600G 1.2, 730F 0",
    }),
  }),
  ve: goc.ve,
};
