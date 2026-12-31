import { spec } from "./_td.mjs";
import goc from "../ky/balloon.mjs";
export default {
  y: "Bóng bị kéo trĩu xuống, buông ra thì vọt lên cao kéo dây căng thẳng, lắc lư rồi trôi êm về chỗ, dây quật trễ theo",
  spec: spec(1200, {
    bong: { o: "12 10.6667", ty: "200S 2.4, 500O -4.4, 640S -4.05, 1040S .5, 1180S 0", tx: "200S -.8, 480G 2.4, 780S -1.6, 1020S .4, 1180S 0", r: "200S -9, 440G 15, 720S -12, 980S 5, 1170S 0", sy: "200S .92, 380O 1.08, 620S 1", sx: "200S 1.05, 380O .95, 620S 1" },
    day: { o: "12.04 18.3333", up: "bong", r: "190S -38, 225L -38, 390G 10, 560S 24, 800S -28, 1010S 14, 1170S 0", sy: "130S .78, 225L .78, 400G 1.18, 560S 1, 800S .95, 1000L 1" },
  }),
  ve: goc.ve,
};
