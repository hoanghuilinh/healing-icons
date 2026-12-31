import { spec } from "./_td.mjs";
import goc, { bonGoc } from "../ky/user-focus.mjs";
export default {
  y: "Người lùi ra xa nhỏ lại, bốn góc khung bung rộng ra khỏi khung hình rồi thụt vào thò ra dò nét, người bước hai bước lắc lư tiến sát tới, bốn góc bấm chặt lại khoá nét",
  spec: spec(940, {
    ...bonGoc([[150, "O", 3.4], [300, "S", -.85], [440, "S", 5.3], [485, "L", 5.3], [620, "F", -.16], [740, "G", .25], [850, "G", 0]]),
    nguoi: { o: "12 13", s: "150O .8, 200L .8, 340S .93, 475S 1.2, 510L 1.2, 660G .95, 780G 1.01, 880G 1", tx: "200L 0, 340S -.8, 475S 1.5, 510L 1.5, 660G 0", ty: "150O -.5, 270S .2, 340S -.1, 410S -1.4, 475S .6, 510L .6, 660G -.1, 880G 0" },
    dau: { o: "12 8.6667", up: "nguoi", tx: "200L 0, 340S -.6, 475S .8, 525L .6, 660G 0" },
    vai: { o: "12 17.6667", up: "nguoi" },
  }),
  ve: goc.ve,
};
