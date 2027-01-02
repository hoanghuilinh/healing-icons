import { spec, mo } from "./_dung.mjs";
import { luoiO } from "./grid-empty-obj-bottom-left.mjs";
// Mặt trống t là thanh đáy, luôn phẳng (uốn cong thì cả hình thành khuôn mặt cười), trên nó xếp hai ô d e rồi ba ô a b c.
const H = (x, y, w) => [x, y, x + w, y + 3.3333], O = { a: H(3.6667, 3.6667, 3.3333), b: H(10.3333, 3.6667, 3.3333), c: H(17, 3.6667, 3.3333), d: H(3.6667, 10.3333, 6.6667), e: H(13.6667, 10.3333, 6.6667), t: H(3.6667, 17, 16.6667) };
/** moc: kênh tx, ty, r của từng ô a b c d e và của mặt trống t. Mốc đếm bằng khung 60 Hz. */
export const matTrong = (dur, moc) => {
  const L = luoiO(dur, O, moc, { bo: 1 });
  return {
    spec: spec(dur, L.bp, { tron: true }),
    ve: { outline: L.net("de", 2) + L.net("tabc"), "outline-duo": mo(0.3, L.nen("tabc", 2)) + L.net("detabc"), fill: L.dac("de", 2) + L.dac("tabc"), "fill-duo": mo(0.4, L.dac("de", 2)) + L.dac("tabc") },
  };
};
export default {
  y: "Mặt trống: thanh đáy bị gõ lún bên trái, hai ô giữa hụt chân tụt theo, ba ô trên rơi theo sau, rồi mặt trống bật lên hất hai ô giữa nẩy lệch nhau, ba ô trên vọt cao nghiêng ngả, rơi về lần lượt từ hàng dưới lên, trống ngân thêm một nhịp",
  ...matTrong(950, {
    t: { ty: "7S 1.9, 8L 1.9, 15S -1.7, 17L -1.7, 27S .9, 35S -.3, 44S 0", r: "7S -4, 8L -4, 15S 4, 17L 4, 27S -1, 36S 0" },
    d: { ty: "2L 0, 9S 1.2, 10L 1.2, 16S -2, 18L -2, 26F .5, 31S -.2, 39S 0", r: "2L 0, 9S -3, 10L -3, 16S 8, 18L 8, 26F -2, 32S 0" },
    e: { ty: "2L 0, 9S 1, 10L 1, 17S -2, 21L -2, 29F .5, 34S -.2, 42S 0", r: "2L 0, 9S -3, 10L -3, 17S 8, 21L 8, 29F -2, 35S 0" },
    a: { ty: "4L 0, 10S .4, 11L .4, 17S -2.35, 21L -2.35, 31F .4, 36S -.2, 44S 0", r: "11L 0, 17S -12, 21L -14, 31F 2, 38S 0" },
    b: { ty: "4L 0, 11S .5, 12L .5, 19S -2.35, 24L -2.35, 34F .4, 39S -.2, 47S 0", r: "12L 0, 19S 12, 24L 12, 34F -2, 41S 0" },
    c: { ty: "4L 0, 10S .5, 11L .5, 19S -2.3, 27L -2.3, 37F .4, 42S -.2, 50S 0", r: "12L 0, 19S 16, 27L 16, 37F -2, 44S 0" },
  }),
};
