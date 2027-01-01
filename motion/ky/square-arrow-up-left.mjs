import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { dangNe } from "./merge.mjs";
import { doc } from "../ky-td/_td.mjs";
import { hop4, veHop } from "./square-arrow-up.mjs";
const T = { chop: [8.3333, 8.3333], canh: [[13, 8.3333], [8.3333, 13]], duoi: [15.6667, 15.6667] };
// Hộp đứng kiễng: góc dưới phải là chân trụ, không rời đất. k: kiễng tới đâu (1 là hết cỡ), n: lún (nóc hạ n, hông bè ra).
/** dang: { vut: góc trên trái vươn ra, nhac: góc dưới trái nhấc (góc trên phải nghiêng vào), tut: hai góc đó thụt dọc cạnh, nhon: góc nhọn đi }. */
export const kieng = (dur, { vut, nhac, tut, nhon }, k, n, ten) => {
  const K = doc("tx", k, dur), N = doc("tx", n, dur), P = dangNe(dur, "h", (t) => [K(t), N(t)], [0.1, 0.4]);
  const net_ = ([k, n]) => { const w = 0.3 * n; return hop4([[-vut * k - w, -vut * k + n], [-nhac * k + w, tut * k + n], [w, 0], [tut * k - w, -nhac * k]], [2.6667 - nhon * Math.max(k, -0.3), 2.6667, 2.6667 - Math.max(0, k) * 0.5, 2.6667]); };
  return { spec: spec(dur, { ...P.bp, ...nhe(tenKeo(dur, T, ten)) }, { tron: true }), ve: veHop(P, T, { net_ }) };
};
export default {
  y: "Mũi tên lùi rồi húc vào góc trên trái, góc hộp vểnh nhọn lên như mỏ chim, đáy trái bị nhấc khỏi đất, cả hộp nặng đứng kiễng trên góc dưới phải, chới với một nhịp, rồi ngồi phịch xuống bè ra",
  ...kieng(900, { vut: 2.1, nhac: 2.8, tut: 0.9, nhon: 1.5 },
    "130S -.14, 222L -.14, 350O 1, 415S .84, 480S .98, 510L .98, 605F 0", "600L 0, 655O 1.25, 780S -.25, 870S 0", {
      mui: "130S -2.1, 160L -2.1, 232F 2.1, 350O 2.9, 415S 2.5, 480S 2.8, 515L 2.8, 610F .6, 675O -1.8, 800S .3, 880S 0", duoi: "130S -1.1, 165L -1.1, 250F 1.4, 370O 2.7, 515L 2.6, 615F .4, 675O -1.2, 800S .2, 880S 0",
      cup: "130S -5, 165L -5, 240S 7, 350S 2, 515L 2, 605S 3, 675S -5, 800S 0",
    }),
};
