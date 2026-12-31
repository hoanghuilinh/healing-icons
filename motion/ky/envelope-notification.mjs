import { spec, mang, den, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { tron } from "./connected-dots-2.mjs";
import { phongBiNe, theoXien, vePhongBi } from "./envelope-arrow-right.mjs";
const C = [21.6667, 19.3333], R = 2.3333;
/** Chấm rơi nảy trên góc thư. nhay: các cú nhảy [lúc rời, lúc chạm, cao, văng ra phải]; giữa hai cú chấm nằm trên góc và chìm nổi theo góc thư.
 * det: dãy mốc độ bẹp của chấm (1 là tròn); lui: giữ lùi khỏi mép phải khung; the, nap, hep, khe như phongBiNe. */
export const roiNay = (dur, { than, nap, nhay, det, lui = 0, hep, khe }) => {
  const M = theoXien(dur, than), D = track("sy", det, dur), goc = (t) => { const [x, y] = M(t)(C); return [x - C[0], y - C[1]]; };
  const cho = (t) => {
    const b = 1 + (1 - tai(D, t)) * 0.6, giu = lui * Math.min(1, t / 14, (dur - t) / 20), n = nhay.find(([a, z]) => t > a && t < z);
    let [x, y] = goc(t);
    if (n) { const [a, z, h, X] = n, u = (t - a) / (z - a), p = goc(a), q = goc(z); x = p[0] + (q[0] - p[0]) * u + X * Math.sin(Math.PI * u ** 0.75); y = p[1] + (q[1] - p[1]) * u - 4 * h * u * (1 - u); }
    return { tx: lui ? Math.min(x, 0) - giu - Math.max(0, b - 1) * R : x, ty: y + (1 - tai(D, t)) * R * 0.7, sx: b, sy: tai(D, t) };
  };
  return { ...phongBiNe(dur, { than, nap, vat: (t) => { const { tx, ty } = cho(t); return [[C[0] + tx, C[1] + ty]]; }, day: R, y: 13.3333, x: 15.6667, hep, khe }), bao: khung(dur, C.join(" "), undefined, cho) };
};
const DUR = 960;
export default {
  y: "Góc thư nhún xuống hất chấm báo bay lên, chấm rơi phịch lại góc làm cả lá thư chúi sang phải như bập bênh, chấm nảy hai lần nhỏ dần, mỗi lần chạm góc thư lại lún theo rồi yên",
  spec: spec(DUR, roiNay(DUR, {
    than: { o: "10 20.6667", tx: "420L 0, 495O -.45, 620S 0", r: "105S 2.5, 215O -4, 420L -3.4, 495O 6, 610S -2, 680L -1.8, 735O 3, 810S -.7, 835L -.6, 875O .9, 950S 0" },
    nap: "425L 0, 530O -1.9, 650G .1, 690L 0, 765O -.9, 880G 0",
    nhay: [[130, 420, 6.3, 0], [500, 680, 2.6, 0], [735, 835, 0.8, 0]],
    det: "105S .9, 150O 1.05, 270S 1, 415L 1.05, 460O .84, 520G 1.03, 675L 1.02, 710O .91, 760G 1, 838L 1, 870O .96, 940G 1",
    lui: 0.16, hep: [5, 12], khe: 1.3,
  }), { tron: true }),
  ve: vePhongBi({ y: 13.3333, x: 15.6667, ho: den("bao", tron(C, 4.3333)), dau: (c) => mang("bao", tron(C, R), c), napSau: true }),
};
