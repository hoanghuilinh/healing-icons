import { tyLe, VUONG } from "./aspect-ratio-horizontal.mjs";
import { ghiGon, hamMoc } from "./caret-down.mjs";
export const K = tyLe(VUONG, 2, false);
/** Hai góc ngắm quay quanh tâm khung (nửa vòng là trùng hình). xoay: góc quay (độ); vao: quãng rụt vào giữa theo đường chéo; khung(goc, t): góc quay của khung. */
export const vanKhoa = (dur, { xoay, vao, khung }) => {
  const q = hamMoc(xoay, dur), v = hamMoc(vao, dur), g = (f, lech) => ghiGon(f, 0, dur, dur, lech);
  // Quãng rụt vào nằm theo đường chéo đang quay: góc trên phải rụt theo hướng (-1, 1), góc dưới trái thì ngược lại.
  const quay = (t) => { const a = (q(t) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [v(t) * (-c - s), v(t) * (c - s)]; };
  const r = g(q, 0.15), xy = (d) => ({ r, tx: g((t) => d * quay(t)[0], 0.01), ty: g((t) => d * quay(t)[1], 0.01) });
  return K.spec(dur, { yen: { r: g((t) => khung(q(t), t), 0.1) }, ga: xy(1), gb: xy(-1) });
};
export default {
  y: "Hai góc ngắm rụt vào rồi vặn quay nửa vòng quanh tâm như xoay núm két sắt, tới đích thì bung ra cài vào khung, khung bị đà cài giật xoay theo một nấc rồi bật về ngay ngắn",
  spec: vanKhoa(900, {
    xoay: "180S -16, 215L -16, 570S 191, 720S 178.4, 860G 180", vao: "170S 1, 430L 1, 535S -.6, 690L -.6, 850G 0",
    khung: (a, t) => (t < 400 ? 0 : t < 570 ? Math.max(0, a - 180) : a - 180),
  }),
  ve: K.ve,
};
