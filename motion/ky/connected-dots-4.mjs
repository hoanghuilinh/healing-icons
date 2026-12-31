import { spec, track } from "./_dung.mjs";
import { tai } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { chamDi, noiDay, veMang } from "./connected-dots-2.mjs";
const C = [[12, 4.3333], [19.6667, 12], [12, 19.6667], [4.3333, 12]], TOI = 14;
const DAY = [[[13.8853, 6.2187], [17.7813, 10.1147]], [[17.7813, 13.8853], [13.8853, 17.7813]], [[10.1147, 17.7813], [6.2187, 13.8853]], [[6.2187, 10.1147], [10.1147, 6.2187]]];
/** Giàn bốn chấm: doc, ngang là quãng cặp trên dưới và cặp trái phải đi ra xa tâm (âm là ép vào). */
export const gian = (dur, doc, ngang) => {
  const V = track("tx", doc, dur), H = track("tx", ngang, dur), P = [(t) => [12, 4.3333 - tai(V, t)], (t) => [19.6667 + tai(H, t), 12], (t) => [12, 19.6667 + tai(V, t)], (t) => [4.3333 - tai(H, t), 12]];
  return { C: P, bp: {
    yen: { o: "12 12", op: yenDong(dur).yen },
    ...Object.fromEntries(P.flatMap((p, k) => [[`c${k}`, chamDi(dur, C[k], p)], [`d${k}`, noiDay(dur, p, P[(k + 1) % 4], ...DAY[k], TOI)]])),
  } };
};
const DUR = 940;
export default {
  y: "Giàn bốn chấm vươn cao lấy đà rồi hai chấm trên dưới ép mạnh vào nhau, bật ngược lại thì tới lượt hai chấm trái phải ép vào, dây xoè ra khép lại như kéo xếp, rồi về hình thoi",
  spec: spec(DUR, gian(DUR,
    "120O .5, 145L .5, 320S -3, 355L -3, 545S .5, 590L .5, 735G -.4, 860G 0",
    "120O -.9, 145L -.9, 320S .5, 355L .5, 545S -3, 590L -3, 735G .25, 860G 0",
  ).bp, { tron: true }),
  ve: veMang({ cham: C.map((c, k) => [`c${k}`, c]), r: 2.6667, chamD: C.map((c, k) => [`c${k}`, c]), rd: 3, day: DAY.map((d, k) => [`d${k}`, ...d]), toi: TOI }),
};
