import { spec } from "./_dung.mjs";
import { hinhGoc, tenRoiGoc, veRoiGoc, NEN } from "./arrow-from-corner-bottom-left.mjs";
export const HINH = hinhGoc(-1, -1);
/** Từ đỉnh mũi tới đỉnh góc: mũi tên nằm trong tay thì xoay cùng tâm với góc. */
export const TAY = (50 / 3) * Math.SQRT2;
export const VE = {
  nen: NEN, ngan: 2 / 3,
  ten: ["M4.6667 11.0133v-4.9333l8.2933 8.2933c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147L6.0813 4.6667h4.9333c.552 0 1-.448 1-1s-.448-1-1-1H3.6667c-.552 0-1 .448-1 1v7.3467c0 .552.448 1 1 1s1-.448 1-1Z", "M4.6667 11.0133V6.08L12.96 14.3733C13.1547 14.568 13.4107 14.6667 13.6667 14.6667 13.9227 14.6667 14.1787 14.5693 14.3733 14.3733 14.764 13.9827 14.764 13.3493 14.3733 12.9587L6.0813 4.6667H11.0147C11.5667 4.6667 12.0147 4.2187 12.0147 3.6667 12.0147 3.1147 11.5667 2.6667 11.0147 2.6667H3.6667C3.1147 2.6667 2.6667 3.1147 2.6667 3.6667V11.0133C2.6667 11.5653 3.1147 12.0133 3.6667 12.0133 4.2187 12.0133 4.6667 11.5653 4.6667 11.0133Z"],
};
const DUR = 900;
export default {
  y: "Góc khung như bàn tay cầm mũi tên: vặn cổ tay ra sau mang cả mũi tên ngả theo, rồi vung mạnh về trước, mũi tên rời tay phóng lên góc trên trái, cạnh đứng quất theo đà rồi cả góc xoay về",
  spec: spec(DUR, tenRoiGoc(DUR, HINH, {
    tam: TAY,
    ten: { mui: "210S -3, 245L -3, 320F -.6, 420O 3, 500L 3, 720S -.5, 860S 0", duoi: "210S -3, 245L -3, 325F -1, 440O 2, 510L 2, 730S -.5, 860S 0", nghieng: "210S 8, 245L 8, 335F .4, 430O -1, 510L -1, 700S .5, 860S 0" },
    goc: { xoay: "210S 8, 245L 8, 345F -5, 430O -9, 620S 3, 760S -1, 870S 0", docKhep: "210S -2, 260L -2, 345S -6, 440O 7, 590S -4, 740S 1, 870S 0", ngangKhep: "210S 3, 260L 3, 440S -2, 640S 0", di: "210S .6, 245L .6, 420O 1.6, 640S -.3, 800S 0" },
  }), { tron: true }),
  ve: veRoiGoc(HINH, VE),
};
