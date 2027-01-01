import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { BAT, bat, veBat, tuMoc, xoay } from "./expand.mjs";
/** Hai mũi tên ở góc trên trái và dưới phải. */
export const H3 = { ...BAT, chan: 4.3333, ten: [0, 2] };
/** goc: mốc của bốn góc; duoi: mốc `ra` của đuôi hai mũi [trên trái, dưới phải]; quay: độ. */
export const loXo = (dur, goc, [d0, d2], quay) => {
  const f = tuMoc(dur, goc), g = tuMoc(dur, [d0, {}, d2, {}]), e = { 0: g[0], 2: g[2] }, q = quay && doc("tx", quay, dur);
  return spec(dur, nhe(q ? bat(dur, xoay(f, H3, q), H3, xoay(e, H3, q, (i) => (i ? [14.6667, 14.6667] : [9.3333, 9.3333]))) : bat(dur, f, H3, e)), { tron: true });
};
const phu = { ra: "160S 1.7, 205L 1.7, 300O 1.5, 345L 1.5, 450O -1.2, 490L -1.2, 640G .45, 800G 0" };
export default {
  y: "Hai mũi tên bị ấn dồn vào giữa như lò xo nén, tấm vuông phình sang hai góc kia, chốt trên tuột trước: mũi trên trái bật vọt ra kéo thân dài ngoẵng, tới mũi dưới phải bật nốt, hai đuôi thu theo sau, cả tấm nảy vào một cái rồi yên",
  spec: loXo(880, [
    { ra: "160S -2, 205L -2, 290O 1.6, 345L 1.6, 430O 1, 490O 1.5, 640G -.6, 800G 0" }, phu,
    { ra: "160S -2, 205L -2, 290O -1.75, 340L -1.75, 430O 1.6, 490L 1.6, 640G -.6, 800G 0" }, phu,
  ], [{ ra: "160S -1.4, 360L -1.4, 480O 1.6, 640G -.5, 810G 0" }, { ra: "160S -1.4, 490L -1.4, 600O .7, 690G -.3, 830G 0" }]),
  ve: veBat(H3, [0, 2], [1, 3]),
};
