import { spec } from "./_td.mjs";
import goc, { tan } from "../ky/umbrella.mjs";
const DUR = 1060;
// Ghi dày lúc cụp và bung, thưa dần lúc lắng; bỏ kênh không đổi cho nhẹ.
const LUC = [...Array.from({ length: 25 }, (_, i) => i * 22), ...[590, 640, 700, 770, 840, DUR]], DUNG = (k, v) => k.startsWith("s") && v.split(", ").every((m) => m.endsWith(" 1"));
const TAN = Object.fromEntries(Object.entries(tan(DUR, "176G 1, 340G -.3, 560G -.12, 700G .05, 840G 0", LUC)).map(([n, p]) => [n, Object.fromEntries(Object.entries(p).filter(([k, v]) => !DUNG(k, v)))]));
export default {
  y: "Ô cụp lại nhún xuống lấy đà, bật bung căng đón trúng gió, bị nhấc bổng lên và chao ngả sang phải, rồi lượn sang trái hạ dần như dù và đứng thẳng lại",
  spec: spec(DUR, {
    // Gốc ở giữa tán để chao như dù, cán quét theo bên dưới.
    root: { o: "12 9", ty: "170S .8, 190L .8, 410O -3.6, 500S -3.3, 720S -1, 860S .35, 980S 0", r: "190L 0, 420O 15, 500S 13, 720S -8, 890S 2.5, 1000S 0", tx: "190L 0, 420O 1.6, 720S -1, 900S 0" },
    ...TAN,
    can: { o: "12 17.3333", ty: "175G 0, 340G 1.1, 560G -.2, 760G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
