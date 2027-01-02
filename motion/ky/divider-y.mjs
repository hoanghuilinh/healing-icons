import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
import { veDivider } from "./divider-x.mjs";
const s = (n) => +n.toFixed(2);
/** Tấm bạt căng hai đầu: lòng bạt phẳng, trũng l ở bên trái và p ở bên phải, hai mép vén lên ôm theo góc bo của khối. */
const bat = ([l, p]) => { if (!l && !p) return "M2.6667 12H21.3333"; const k = (p - l) / 5; return `M2.67 ${s(12 + 0.45 * l)}C4 ${s(12 + 0.75 * l)} 5 ${s(12 + l - k)} 7 ${s(12 + l)}L17 ${s(12 + p)}C19 ${s(12 + p + k)} 20 ${s(12 + 0.75 * p)} 21.33 ${s(12 + 0.45 * p)}`; };
/** tren, duoi: kênh của hai khối; l, p: dãy mốc độ trũng bên trái, bên phải (bỏ p thì trũng đều). Mốc đếm bằng khung 60 Hz. */
export const batNhun = (dur, { tren, duoi, l, p = l }) => {
  const [L, R] = [l, p].map((m) => doc("tx", k60(m), dur)), P = dangNe(dur, "v", giuNac(dur, (t) => [L(t), R(t)], [0.3, 0.3]), [0.01, 0.01]), k = (o, b) => ({ o, ...Object.fromEntries(Object.entries(b).map(([n, m]) => [n, k60(m)])) });
  return { spec: spec(dur, { ...P.bp, a: k("12 5.6667", tren), b: k("12 18.3333", duoi) }, { tron: true }), ve: veDivider(false, (c) => lopDang(P, bat, "net", c)) };
};
export default {
  y: "Bạt nhún: khối trên nhấc lên rồi rơi phịch xuống, tấm bạt giữa trũng sâu ôm lấy nó và ấn khối dưới lún theo, rồi bạt bật vồng lên tung khối trên bay cao, khối rơi lại nhún nhẹ rồi yên",
  ...batNhun(900, {
    tren: { ty: "8S -1.5, 9L -1.5, 14F 1.1, 20O 3.75, 22L 3.75, 31S -1.85, 37F .4, 42S .7, 49S 0" },
    l: "13L 0, 20O 2.8, 22L 2.8, 29S -1.4, 32L -1.4, 38S .5, 41S .8, 48S 0", duoi: { ty: "12L 0, 19S 1.85, 23L 1.85, 30S -.6, 41S .25, 49S 0" },
  }),
};
