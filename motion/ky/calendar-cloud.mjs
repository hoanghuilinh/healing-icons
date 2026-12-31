import { spec, net, mang, den } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const MAY = "M18.6667 14.3333C16.9729 14.3333 15.5615 15.488 15.1404 17.0485C14.9873 17.0169 14.8289 17 14.6667 17C13.378 17 12.3333 18.0447 12.3333 19.3333C12.3333 20.622 13.378 21.6667 14.6667 21.6667H18.6667C20.6917 21.6667 22.3333 20.0249 22.3333 18C22.3333 15.9751 20.6917 14.3333 18.6667 14.3333Z";
const MAYT = "M18.6667 13.3333C16.8509 13.3333 15.2227 14.3991 14.4629 16.0059C12.7195 16.112 11.3333 17.5639 11.3333 19.3333C11.3333 21.1712 12.8288 22.6667 14.6667 22.6667H18.6667C21.2396 22.6667 23.3333 20.5729 23.3333 18S21.2396 13.3333 18.6667 13.3333Z";
const TO = "m9.3333,19.3333c0-2.4205,1.6269-4.4889,3.8692-5.1296 1.2311-1.7715,3.276-2.8704,5.4641-2.8704 1.2196,0,2.3488.3532,3.3333.9275v-4.9275H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h4.4087c-.4593-.7877-.742-1.6911-.742-2.6667Z";
/** Như treo ở calendar-alert nhưng tờ lịch được nhấc lên: chỗ móc đứng yên, khoen ngắn lại vì tờ lịch trượt lên dọc theo nó. */
export const nhac = (dur, { goc = "0L 0", ngang = "0L 0", xuong = "0L 0" }) => {
  const [A, X, Y] = [goc, ngang, xuong].map((s) => doc(s, dur)), DO = 180 / Math.PI, bp = treo(dur, { goc, ngang, xuong });
  [7.6667, 16.3333].forEach((x, i) => {
    const dx = x - 12, n = `n${i + 1}`, { op } = bp[n];
    bp[n] = { ...khung(dur, `${x} 4.3333`, undefined, (t) => { const a = A(t) / DO, vx = X(t) + dx * (Math.cos(a) - 1), vy = 2.6667 + Y(t) + dx * Math.sin(a); return { r: Math.atan2(-vx, vy) * DO, tx: vx, ty: vy - 2.6667, d: 1 - Math.hypot(vx, vy) / 4.5333 }; }), op };
  });
  return bp;
};
const DUR = 920, T = 275;
export default {
  y: "Mây bẹp xuống thấp rồi phồng lên nổi bổng, đội tờ lịch trôi lên dọc hai khoen treo, lơ lửng một nhịp rồi cả hai êm êm hạ xuống",
  spec: spec(DUR, {
    dau: {
      o: "17.3333 22.6667", k: "150O -4, 180L -4, 430G 6, 630G -2.5, 800G 0", sx: "150O 1.04, 180L 1.04, 430G .97, 630G 1.02, 800G 1", sy: "150O .85, 180L .85, 430G 1.06, 630G .97, 800G 1",
      tx: "150O 0, 180L 0, 430G -.6667, 630G .1333, 800G 0", ty: "150O .88, 180L .88, 430G -2.4, 630G .3333, 800G 0",
    },
    ...nhac(DUR, { xuong: `${T}L 0, 465S -1.3333, 500L -1.3333, 690S .2667, 840S 0`, goc: `${T}L 0, 465S -1.6, 500L -1.6, 690S .5, 840S 0`, ngang: `${T}L 0, 465S -.3333, 690S 0` }),
  }, { tron: true }),
  ve: lich({ canh: 10.6968, day: 8.5565, to: TO, ho: den("dau", MAYT, 'stroke="#000" stroke-width="3.7333" stroke-linejoin="round"') }, (c, s) =>
    s.startsWith("fill") ? mang("dau", MAYT, c) : (s === "outline" ? "" : mang("dau", MAY, 2, 'opacity=".3"')) + net("dau", MAY, c)),
};
