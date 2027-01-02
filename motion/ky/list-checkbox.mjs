import { spec, net, mang, mo } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
const TICH = [[2.992, 7.5213], [4.804, 9.3333], [9.3333, 3.444]], [, [EX, EY]] = TICH, TAM = [6, 17.3333], RAD = Math.PI / 180;
const DT = "M2.992 7.5213L4.804 9.3333L9.3333 3.444", D1 = "M13.6667 7H21.6667", D2 = "M13.6667 17H21.6667";
const O = "M7.6667 14.3333H4.3333C3.597 14.3333 3 14.9303 3 15.6667V19C3 19.7364 3.597 20.3333 4.3333 20.3333H7.6667C8.403 20.3333 9 19.7364 9 19V15.6667C9 14.9303 8.403 14.3333 7.6667 14.3333Z";
const O_TO = "M7.6667 13.3333H4.3333C3.0447 13.3333 2 14.378 2 15.6667V19C2 20.2887 3.0447 21.3333 4.3333 21.3333H7.6667C8.9553 21.3333 10 20.2887 10 19V15.6667C10 14.378 8.9553 13.3333 7.6667 13.3333Z";
/** Dấu tích nhảy lên ô như người nhảy lên tảng băng trôi. tich: mốc tx, ty, r quanh khuỷu; o: mốc của ô quanh tâm ô; khe: khe nhỏ nhất giữa dấu và ô, `ty` đi sâu hơn thì dấu bị ô giữ lại nên luôn cưỡi đúng mặt ô. */
export const tangBang = (dur, { tich, o, d1 = {}, d2 = {}, khe = 0.6 }) => {
  const f = (m) => Object.fromEntries(["tx", "ty", "r"].map((k) => [k, m[k] ? doc("tx", m[k], dur) : () => 0])), T = f(tich), B = f(o);
  const diem = [0, 0.5, 1].map((k) => TICH[0].map((v, i) => v + (TICH[1][i] - v) * k)).concat([0.15, 0.3, 0.5, 1].map((k) => TICH[1].map((v, i) => v + (TICH[2][i] - v) * k)));
  const ho = (t, y) => { const c = Math.cos(T.r(t) * RAD), s = Math.sin(T.r(t) * RAD), C = Math.cos(B.r(t) * RAD), S = Math.sin(B.r(t) * RAD); return Math.min(...diem.map(([a, b]) => {
    const x = EX + T.tx(t) + (a - EX) * c - (b - EY) * s - TAM[0] - B.tx(t), z = EY + y + (a - EX) * s + (b - EY) * c - TAM[1] - B.ty(t), u = Math.abs(x * C + z * S) - 1.6667, v = Math.abs(z * C - x * S) - 1.6667;
    return Math.hypot(Math.max(u, 0), Math.max(v, 0)) + Math.min(Math.max(u, v), 0) - 2.3333 - 1;
  })); };
  const ty = (t) => { let y = T.ty(t); while (ho(t, y) < khe && y > -6) y -= 0.02; return y; };
  const tc = (c) => net("tich", DT, c), hai = (a, b) => net("d1", D1, a) + net("d2", D2, b);
  return {
    do: { ho: (t) => ho(t, ty(t)), ty },
    spec: spec(dur, { tich: { ...nhe({ tich: { o: `${EX} ${EY}`, ty: ghi(ty, dur) } }).tich, tx: tich.tx, r: tich.r }, o: { o: TAM.join(" "), ...o }, d1: { o: "17.6667 7", ...d1 }, d2: { o: "17.6667 17", ...d2 } }),
    ve: {
      outline: hai(2, 1) + tc(2) + net("o", O), "outline-duo": mang("o", O, 2, 'opacity=".3"') + hai(1, 1) + tc(1) + net("o", O),
      fill: hai(2, 1) + tc(2) + mang("o", O_TO), "fill-duo": mo(0.4, hai(2, 2)) + mang("o", O_TO) + tc(1),
    },
  };
};
const { spec: sp, ve } = tangBang(940, {
  tich: { tx: "140S -.3, 320G -.2, 560L .2, 760S 0", ty: "140S -1.3, 160L -1.3, 280F 2.4, 300L 9, 560L 9, 561L 3.4, 690O -1.3, 830S 0", r: "140S 4.5, 280F -2, 330O 4, 450S -14, 575S 10, 700S -4, 840S 0" },
  o: { ty: "278L 0, 370O 1.5, 520S .5, 560S 1.3, 700S -.4, 830S 0", r: "278L 0, 385O -17, 520S 11, 670S -5, 800S 0" },
  d2: { ty: "330L 0, 450S 1.3, 590S -.8, 730S .4, 850S 0" },
});
export default {
  y: "Nhảy lên tảng băng: dấu tích lấy đà nhảy khỏi hàng trên, khuỷu đáp lệch xuống nóc ô, ô như tảng băng trôi chìm một góc, dấu tích chới với ngả theo bên này rồi bên kia, sóng làm dòng dưới dập dềnh, rồi dấu tích đạp ô nhảy về hàng trên",
  spec: sp, ve,
};
