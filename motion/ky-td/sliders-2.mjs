import { BOI, am } from "../ky/sliders-2.mjs";
const SONG = "7L 0, 13S 1.3, 38L 1.3, 48S -.25, 55S 0";
const BEN = (m) => ({ di: "4S 1.2, 5L 1.2, 27S -4.3, 30L -4.3, 42S 2.4, 51S 0", doc: "26L 1, 28O .84, 31L .84, 36S 1.08, 43S 1", ray: { ty: m } });
export default {
  y: "Vách dây thun: núm giữa vượt hai làn ngoài rồi lao căng vách trái phồng ra ngoài khung như dây ná, bị bắn vụt ngược qua cả đường bơi, thúc mẩu thanh bên phải văng ra khỏi khung, rồi trôi về chỗ",
  spec: BOI.chay(950, {
    t: BEN(am(SONG)), d: BEN(SONG),
    g: { di: "3L 0, 7S .7, 8L .7, 17S -9.95, 21O -15.2, 25L -15.2, 35S 3.4, 38L 3.4, 50S -.3, 56S 0", ho: "25L 0, 27L .7, 29L .7, 32L 0", dau: "16.5L 0, 21O -5.25, 25L -5.25, 29S .4, 34S 0", cuoi: "31L 0, 35S 3.3, 38L 3.3, 48S -.2, 54S 0", doc: "8L 1, 13S 1.1, 17L 1, 21O .82, 25L .82, 30S 1.14, 35L .9, 42S 1", ngang: "8L 1, 13S .93, 17L 1, 21O 1.1, 25L 1.1, 30S .9, 35L 1.05, 42S 1" },
  }),
  ve: BOI.ve,
};
