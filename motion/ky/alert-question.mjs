import { spec, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
import { nghiMang } from "./subscription.mjs";
import { noiDay, em } from "./u-turn-to-left.mjs";
// ===== Ngó trộm: dấu hỏi là cái cổ dài có đầu cuộn. Đọc hướng của nét gốc theo độ dài từ gốc lên, rồi vẽ lại: đầu duỗi ra, cổ ngả, nên nét luôn cong mượt và dày 2 =====
const NGHI = "M7.472 6.8053C8.3959 4.6458 9.7917 3.5493 12.2293 3.5493 14.3333 3.5493 16.196 4.812 16.196 7.4946 16.196 11.2706 11.5 10.4853 11.5 14.9999";
const DAC = "m11.5 16c-.5521 0-1-.4479-1-1 0-2.8737 1.6217-4.0287 2.9251-4.9564 1.1635-.8281 1.7708-1.3184 1.7708-2.5488 0-2.7331-2.2708-2.9453-2.9668-2.9453-1.9212 0-3.0325.7676-3.8379 2.6491-.2168.5079-.8033.7428-1.3125.526-.5079-.2168-.7435-.8047-.526-1.3125 1.1269-2.6355 2.9309-3.8627 5.6764-3.8627 2.472 0 4.9668 1.5293 4.9668 4.9453 0 2.3191-1.4479 3.3503-2.6107 4.1784-1.1653.8288-2.0853 1.4844-2.0853 3.3268 0 .5521-.4479 1-1 1Z";
const CHAM = "M11.544 21.3333C12.2787 21.3333 12.8773 20.7347 12.8773 20S12.2787 18.6667 11.544 18.6667 10.2107 19.2653 10.2107 20 10.8093 21.3333 11.544 21.3333Z";
const KHUC = [[[11.5, 14.9999], [11.5, 10.4853], [16.196, 11.2706], [16.196, 7.4946]], [[16.196, 7.4946], [16.196, 4.812], [14.3333, 3.5493], [12.2293, 3.5493]], [[12.2293, 3.5493], [9.7917, 3.5493], [8.3959, 4.6458], [7.472, 6.8053]]];
const BUOC = 0.05, { GOC, DAI, NUT } = (() => {
  const P = [], N = []; let l = 0;
  for (const B of KHUC) { for (let i = 0; i < 400; i++) { const u = i / 400, v = 1 - u, d = [0, 1].map((k) => 3 * (v * v * (B[1][k] - B[0][k]) + 2 * u * v * (B[2][k] - B[1][k]) + u * u * (B[3][k] - B[2][k]))); P.push([l, Math.atan2(d[1], d[0])]); l += Math.hypot(...d) / 400; } N.push(l); }
  for (let i = 1; i < P.length; i++) P[i][1] -= 2 * Math.PI * Math.round((P[i][1] - P[i - 1][1]) / (2 * Math.PI));
  const G = []; let j = 0; for (let x = 0; x < l + BUOC; x += BUOC) { while (j < P.length - 1 && P[j][0] < x) j++; G.push(P[j][1]); }
  return { GOC: G, DAI: l, NUT: N };
})();
/** q = [duoi, nga, dai, nhac]: đầu duỗi bao nhiêu phần (âm là cuộn chặt thêm), cổ ngả mấy độ (âm là sang trái), cổ ngả nhiều còn đầu chỉ nghiêng theo một phần ba, nét dài thêm mấy phần, gốc nhấc mấy đơn vị (vừa nhấc vừa dạt sang trái gấp rưỡi). */
const co = ([duoi, nga, dai, nhac]) => {
  if (!duoi && !nga && !dai && !nhac) return NGHI;
  const P = [[11.5 - 1.5 * nhac, 15 - nhac]], lech = (w) => ((nga * Math.PI) / 180) * em(w / 0.25) * (1 - 0.65 * em((w - 0.3) / 0.5)), k = BUOC * (1 + dai); let g = GOC[0];
  for (let i = 1; i < GOC.length; i++) { const w = (i * BUOC) / DAI, h = g + lech(w); g += (GOC[i] - GOC[i - 1]) * (1 - duoi * em((w - 0.3) / 0.35)); P.push([P.at(-1)[0] + Math.cos(h) * k, P.at(-1)[1] + Math.sin(h) * k]); }
  const C = (x) => { const u = Math.max(-1, Math.min(P.length, x / BUOC)), i = Math.max(0, Math.min(P.length - 2, Math.floor(u))), f = u - i; return [0, 1].map((a) => P[i][a] + (P[i + 1][a] - P[i][a]) * f); };
  return noiDay(C, [0, 2.6, NUT[0] * 0.72, NUT[0], (NUT[0] + NUT[1]) / 2, NUT[1], (NUT[1] + DAI) / 2, DAI]);
};
/** duoi, nga, dai, nhac: mốc của cổ; cham: kênh của dấu chấm; nac: nấc làm tròn. */
export const ngoTrom = (dur, { duoi, nga, dai, nhac, cham }, nac = [0.05, 2.5, 0.03, 0.2]) => {
  const F = [duoi, nga, dai, nhac].map((m) => (m ? doc("tx", m, dur) : () => 0)), P = dangNe(dur, "n", giuNac(dur, (t) => F.map((f) => f(t)), nac), [0.01, 0.1, 0.01, 0.01]);
  const than = (c) => lopDang(P, co, "net", c), dac = nghiMang(than(1), "n0", DAC);
  return {
    spec: spec(dur, { ...P.bp, cham: { o: "11.544 21.3333", ...cham } }, { tron: true }),
    ve: { outline: than(1) + mang("cham", CHAM, 2), "outline-duo": than(1) + mang("cham", CHAM), fill: dac + mang("cham", CHAM, 2), "fill-duo": mo(0.4, mang("cham", CHAM, 2)) + dac },
  };
};
export default {
  y: "Ngó trộm: dấu hỏi cuộn đầu rụt cổ lại, rồi vươn cổ ngả hẳn sang trái, đầu duỗi ra nghển nhìn qua góc tường, dấu chấm nhảy phắt sang phải giữ thăng bằng, khựng một nhịp, rồi cổ rụt phắt về cuộn lại, chấm nhảy lò cò về dưới chân",
  ...ngoTrom(960, {
    duoi: "150S -.12, 185L -.12, 400O .16, 510L .16, 690S -.07, 840S 0", nga: "150S 9, 185L 9, 400O -31, 510L -31, 690S 6, 840S 0", dai: "150S -.05, 185L -.05, 400O .06, 510L .06, 690S 0",
    cham: { tx: "175L 0, 345G 3.6, 515L 3.6, 690G 0", ty: "175L 0, 260O -1.6, 345F 0, 515L 0, 605O -1.6, 690F 0, 750O -.5, 820F 0", sy: "120S .9, 175L .9, 230O 1.06, 335L 1.04, 365O .78, 460G 1, 515S .92, 570O 1.06, 685L 1.04, 715O .84, 800G 1", sx: "120S 1.06, 175L 1.06, 230O .97, 335L .98, 365O 1.14, 460G 1, 515S 1.05, 570O .97, 685L .98, 715O 1.1, 800G 1" },
  }),
};
