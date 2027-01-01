import { spec, net, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { doi } from "./focus.mjs";
const T = { chop: [15, 9], canh: [[10.3333, 9], [15, 13.6667]], duoi: [9, 15] };
const manh = (c) => net("day", "M3.6667 3.6667V17C3.6667 18.4733 4.86 19.6667 6.3333 19.6667H20.3333", c) + net("goc", "M20.3333 11V3.6667H13", c);
/** goc: mốc góc trên phải bay ra (mỗi trục, dương là lên phải), quay: góc ấy xoay; nga: mảnh L bị hút ngả theo quanh đầu phải (độ); hut: mảnh L xê theo; ten: mốc mũi tên. */
export const tach = (dur, { goc, quay, nga, hut }, ten) => ({
  spec: spec(dur, { ...nhe(tenKeo(dur, T, ten)), goc: { o: "20.3333 3.6667", tx: goc, ty: doi(goc, (v) => -v), ...(quay ? { r: quay } : {}) }, day: { o: "20.3333 19.6667", r: nga, tx: hut, ty: doi(hut, (v) => -v) } }, { tron: true }),
  ve: { outline: manh(1) + veTen(T, 2), "outline-duo": manh(1) + veTen(T, 1), fill: manh(1) + veTen(T, 2), "fill-duo": manh(1) + mo(0.4, veTen(T, 2)) },
});
export default {
  y: "Hai mảnh khung hút nhau như nam châm: mũi tên lùi lấy đà, húc lồng khít vào góc trên phải đẩy góc ấy bật văng ra, mảnh chữ L bị hút kiễng lên ngả theo, tới lúc đứt lực hút thì đổ phịch xuống và bật lùi, hai mảnh rời hẳn nhau, rồi mới trôi về lắp lại",
  ...tach(900, {
    goc: "150S -.3, 251L -.3, 360O 2.2, 590L 2.2, 770G -.15, 860S 0", nga: "150S -.8, 262L -.8, 385O 5.5, 410L 5.5, 515F -.9, 620S .4, 760S 0", hut: "262L 0, 385O .3, 410L .3, 515F -.5, 560O -1.1, 620L -1, 800S 0",
  }, { mui: "150S -1.7, 185L -1.7, 251F 2.9, 360O 6.4, 515L 6.3, 720G -.5, 850S 0", duoi: "150S -1.2, 190L -1.2, 290F 3, 385O 5.7, 520L 5.6, 730G -.3, 850S 0", cup: "185L 0, 240S 8, 340O 0" }),
};
