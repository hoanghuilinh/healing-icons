import { hopO } from "../ky/square-grid.mjs";
import { BA, BAF } from "../ky/square-grid-2.mjs";
const R = hopO(1000, BA, BAF, {
  c: { ty: "5S 1, 14O -6.6, 20F -5.5, 24S -5.9, 26L -5.5, 29S -5.8, 36F 1, 43S -.3, 50S 0" },
  b: { tx: "4S -.9, 7L -.9, 17S 7, 20S 6.3333, 25L 6.3333, 34S -.8, 41S .2, 48S 0", ty: "8L 0, 14S .5, 20F .9, 24S .4, 27L .4, 34S 0" },
  a: { ty: "11L 0, 20F 7.1, 23S 6, 26S 6.5, 33O -3, 42S .9, 49S 0" },
}, {
  hop: { y0: "4S -.2, 13O -5.6, 20F -4.6, 24S -4.9, 28L -4.6, 33S -4.3, 40F .6, 45S -.5, 52S 0" },
  root: { o: "12 21.3333", r: "9L 0, 18S 5, 23S 2, 26L 2, 36S -6, 44S 1.5, 52S 0", ty: "36L 0, 40S .6, 46S 0" },
});
export default {
  y: "Kích nóc: cột cao bật nguyên cả thân đội nóc hộp cao vọt lên, ô dưới chui lọt vào gầm đỡ lấy cột, ô trên rơi phịch xuống chỗ trống, hộp đứng cao lêu nghêu một nhịp, rồi cột nện xuống bắn ô dưới văng ra hất ô trên bay lên, nóc sập theo đè nó về chỗ",
  spec: R.spec, ve: R.ve,
};
