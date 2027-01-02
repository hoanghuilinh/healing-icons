import { hopO } from "../ky/square-grid.mjs";
import { BA, BAF } from "../ky/square-grid-2.mjs";
const R = hopO(1050, BA, BAF, {
  c: { ty: "5S 1, 14O -6.6, 20F -5.5, 24S -5.9, 27S -5.5, 31L -5.5, 34S -5.8, 41F 1, 48S -.3, 55S 0" },
  b: { tx: "4S -.9, 7L -.9, 17S 7, 20S 6.3333, 30L 6.3333, 39S -.8, 46S .2, 53S 0", ty: "8L 0, 14S .5, 20F .9, 24S .4, 32L .4, 39S 0" },
  a: { ty: "11L 0, 20F 7.1, 24S 5.9, 28S 6.5, 31L 6.5, 38O -3, 47S .9, 54S 0" },
}, {
  hop: { y0: "4S -.2, 13O -5.6, 20F -4.6, 24S -4.9, 27S -4.6, 33L -4.6, 38S -4.3, 45F .6, 50S -.5, 57S 0" },
  root: { o: "12 21.3333", r: "9L 0, 18S 5, 24S 2, 31L 2, 41S -6, 49S 1.5, 57S 0", ty: "35L 0, 41S 0, 45S .6, 51S 0" },
});
export default {
  y: "Kích nóc: cột cao bật nguyên cả thân đội nóc hộp cao vọt lên, ô dưới chui lọt vào gầm đỡ lấy cột, ô trên rơi phịch xuống chỗ trống, hộp đứng cao lêu nghêu một nhịp, rồi cột nện xuống bắn ô dưới văng ra hất ô trên bay lên, nóc sập theo đè nó về chỗ",
  spec: R.spec, ve: R.ve,
};
