import { spec, net, mang, den } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const MAY = "M14 10.75C12.7297 10.75 11.6711 11.616 11.3553 12.7864C11.2405 12.7627 11.1217 12.75 11 12.75C10.0335 12.75 9.25 13.5335 9.25 14.5C9.25 15.4665 10.0335 16.25 11 16.25H14C15.5188 16.25 16.75 15.0187 16.75 13.5C16.75 11.9813 15.5188 10.75 14 10.75Z";
const MAYT = "M14 10C12.6382 10 11.417 10.7993 10.8472 12.0044C9.5396 12.084 8.5 13.1729 8.5 14.5C8.5 15.8784 9.6216 17 11 17H14C15.9297 17 17.5 15.4297 17.5 13.5S15.9297 10 14 10Z";
const TO = "m7,14.5c0-1.8154,1.2202-3.3667,2.9019-3.8472.9233-1.3286,2.457-2.1528,4.0981-2.1528.9147,0,1.7616.2649,2.5.6956v-3.6956H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h3.3065c-.3445-.5908-.5565-1.2683-.5565-2Z";
/** Như treo ở calendar-alert nhưng tờ lịch được nhấc lên: chỗ móc đứng yên, khoen ngắn lại vì tờ lịch trượt lên dọc theo nó. */
export const nhac = (dur, { goc = "0L 0", ngang = "0L 0", xuong = "0L 0" }) => {
  const [A, X, Y] = [goc, ngang, xuong].map((s) => doc(s, dur)), DO = 180 / Math.PI, bp = treo(dur, { goc, ngang, xuong });
  [5.75, 12.25].forEach((x, i) => {
    const dx = x - 9, n = `n${i + 1}`, { op } = bp[n];
    bp[n] = { ...khung(dur, `${x} 3.25`, undefined, (t) => { const a = A(t) / DO, vx = X(t) + dx * (Math.cos(a) - 1), vy = 2 + Y(t) + dx * Math.sin(a); return { r: Math.atan2(-vx, vy) * DO, tx: vx, ty: vy - 2, d: 1 - Math.hypot(vx, vy) / 3.4 }; }), op };
  });
  return bp;
};
const DUR = 920, T = 275;
export default {
  y: "Mây bẹp xuống thấp rồi phồng lên nổi bổng, đội tờ lịch trôi lên dọc hai khoen treo, lơ lửng một nhịp rồi cả hai êm êm hạ xuống",
  spec: spec(DUR, {
    dau: {
      o: "13 17", k: "150O -4, 180L -4, 430G 6, 630G -2.5, 800G 0", sx: "150O 1.04, 180L 1.04, 430G .97, 630G 1.02, 800G 1", sy: "150O .85, 180L .85, 430G 1.06, 630G .97, 800G 1",
      tx: "150O 0, 180L 0, 430G -.5, 630G .1, 800G 0", ty: "150O .66, 180L .66, 430G -1.8, 630G .25, 800G 0",
    },
    ...nhac(DUR, { xuong: `${T}L 0, 465S -1, 500L -1, 690S .2, 840S 0`, goc: `${T}L 0, 465S -1.6, 500L -1.6, 690S .5, 840S 0`, ngang: `${T}L 0, 465S -.25, 690S 0` }),
  }, { tron: true }),
  ve: lich({ canh: 8.0226, day: 6.4174, to: TO, ho: den("dau", MAYT, 'stroke="#000" stroke-width="2.8" stroke-linejoin="round"') }, (c, s) =>
    s.startsWith("fill") ? mang("dau", MAYT, c) : (s === "outline" ? "" : mang("dau", MAY, 2, 'opacity=".3"')) + net("dau", MAY, c)),
};
