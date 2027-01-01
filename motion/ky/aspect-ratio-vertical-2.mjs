import { DOC, tyLe } from "./aspect-ratio-horizontal.mjs";
export const K = tyLe(DOC, 2, true);
const am = (m) => m.replace(/ (-?)(\d*\.?\d+)(?=,|$)/g, (_, s, v) => ` ${s || +v === 0 ? "" : "-"}${v}`);
/** Khung nhảy tại chỗ: dau, chan là mép trên và mép dưới; eo: bề ngang thu vào mỗi bên; ngang: góc ngắm thu vào (ít hơn eo, để hai góc không chồng hàng thành số 2); ngamDau, ngamChan: góc ngắm trên và dưới. */
export const nhay = (dur, { dau, chan, eo, ngang, ngamDau, ngamChan, ca }) => K.spec(dur, { canh: { trai: eo, phai: am(eo), tren: dau, duoi: chan }, ga: { tx: am(ngang), ty: ngamDau }, gb: { tx: ngang, ty: ngamChan }, ca });
export default {
  y: "Khung ngồi thụp bè ra trên mặt đất, góc ngắm trên phóng lên đội mép trên vươn cao gầy đi, góc ngắm dưới co theo nhấc đáy rời đất, rồi cả khung rơi xuống đứng lại",
  spec: nhay(940, {
    dau: "210S 5, 250L 5, 420S -.95, 570L -.95, 720S .9, 890G 0", chan: "390L 0, 545S -3.8, 580L -3.8, 705S 0",
    eo: "210S -1.4, 250L -1.4, 420S 1.7, 560S .2, 720S -.6, 890G 0", ngang: "210S -1.4, 250L -1.4, 420S .7, 560S -.1, 720S -.6, 890G 0",
    ngamDau: "200S 5.3, 245L 5.3, 415S -1.4, 563L -1.4, 715S 1.2, 890G 0", ngamChan: "375L 0, 530S -4.6, 568L -4.6, 700S .4, 880G 0",
  }),
  ve: K.ve,
};
