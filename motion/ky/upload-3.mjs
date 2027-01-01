import { spec } from "./_dung.mjs";
import { hopHo, tenDung, veHo } from "./upload-2.mjs";
const H = { x1: 3, x2: 21, y1: 9.6667, y2: 21, mep: 5, nen: 9.3333, nghi: "M16 9.6667h2.3333c1.4733 0 2.6667 1.1933 2.6667 2.6667v6c0 1.4733-1.1933 2.6667-2.6667 2.6667H5.6667c-1.4733 0-2.6667-1.1933-2.6667-2.6667v-6c0-1.4733 1.1933-2.6667 2.6667-2.6667h2.3333" }, T = { chop: [12, 1.6667], canh: [[8, 5.6667], [16, 5.6667]], duoi: [12, 17] };
/** Lò nướng bánh: hop, ten như hopHo, tenDung. */
export const loNuong = (dur, hop, ten, nac) => { const K = hopHo(dur, hop, nac); return { spec: spec(dur, { ...K.bp, ...tenDung(dur, T, ten) }, { tron: true }), ve: veHo(K.F, H, T, true) }; };
export default {
  y: "Lò nướng bánh mì: cần gạt ấn xuống, miệng lò lún thấp và bụng lò phình ra, rồi tách một cái, lát bánh bật tung khỏi lò kéo cả đuôi lên, cái lò nhẹ tênh nẩy theo trễ một nhịp, nhấc hẳn khỏi mặt bàn, rơi xuống bè bụng rồi đứng yên, lát bánh tụt về khe",
  ...loNuong(900, {
    lun: "155S 1.7, 200L 1.7, 300O 0, 556L 0, 620O 1, 760S 0", phinh: "155S 1, 200L 1, 300O 0, 556L 0, 620O .9, 760S 0", nhay: "155S .7, 200L .7, 262F 0, 400O -1.45, 440L -1.45, 560F 0, 620O .5, 760S 0",
  }, { mui: "155S -.25, 200L -.25, 290O .5, 420L .5, 660S 0", duoi: "155S -.6, 200L -.6, 320O 6.4, 400L 6.4, 640G -.7, 780S 0", cup: "200L 0, 245S 11, 350O -8, 460L -6, 640S 3, 780S 0" }),
};
