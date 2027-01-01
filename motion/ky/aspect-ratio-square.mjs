import { tyLe, VUONG } from "./aspect-ratio-horizontal.mjs";
export const K = tyLe(VUONG, 1, true);
const am = (m) => m.replace(/ (-?)(\d*\.?\d+)(?=,|$)/g, (_, s, v) => ` ${s || +v === 0 ? "" : "-"}${v}`);
/** Kéo góc mà tỉ lệ vẫn khoá: p là góc trên trái, q là góc dưới phải, số dương là đi vào giữa theo đường chéo (hai trục bằng nhau nên khung luôn vuông); a, b là góc ngắm của hai góc đó. */
export const keoGoc = (dur, { p, q, a, b }) => K.spec(dur, { canh: { trai: p, tren: p, phai: am(q), duoi: am(q) }, ga: { tx: a, ty: a }, gb: { tx: am(b), ty: am(b) } });
export default {
  y: "Hai góc ngắm bấm vào hai nhịp, góc trên một nấc, góc dưới một nấc, mỗi nấc khung thu vào một cỡ mà vẫn vuông, rồi cả hai cùng bật ra kéo khung to hơn cỡ cũ và về chỗ",
  spec: keoGoc(900, {
    p: "20L 0, 155S 1.65, 385L 1.65, 560S -1.9, 600L -1.9, 775S .25, 880G 0", q: "185L 0, 320S 1.65, 385L 1.65, 560S -1.9, 600L -1.9, 775S .25, 880G 0",
    a: "140S 1, 378L 1, 553S -2.5, 592L -2.5, 775S .3, 880G 0", b: "165L 0, 305S 1, 378L 1, 553S -2.5, 592L -2.5, 775S .3, 880G 0",
  }),
  ve: K.ve,
};
