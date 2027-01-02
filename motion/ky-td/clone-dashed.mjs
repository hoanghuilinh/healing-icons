import goc, { ngoi } from "../ky/clone-dashed.mjs";
const di = "120G -3, 330F 4.6667, 500L 4.6667, 650O -4.4, 700L -4.4, 850F .3, 950G 0", f = (x) => +x.toFixed(4);
export default {
  y: "Thử chỗ: khung nét đứt há thật rộng, tờ đặc lùi ra lấy đà rồi vừa xoay một phần tư vòng vừa lao chéo xuống lọt vào giữa, khung siết ôm, rồi hất tờ bay vọt ra góc trên và rơi về chỗ",
  spec: ngoi(1000, {
    ra: 2.6667, be: 2.6667,
    mo: (k) => `60L 0, 260O ${k}, 345L ${k}, 415O ${f(k - 0.6)}, 485G ${k}, 525L ${k}, 665G -.3, 880G 0`,
    day: (k) => `60L 0, 260O ${k}, 345L ${k}, 415O ${f(k - 0.6)}, 485G ${k}, 495L ${k}, 600O -1.4, 790G .25, 920G 0`,
    cho: { tx: di, ty: di, deu: 90, r: "120G -12, 330S 90, 500L 90, 650O 82, 700L 82, 850G 91.5, 950G 90", s: "120L 1, 320G .95, 345L .95, 415O .88, 485G .95, 510L .95, 640G 1" },
  }),
  ve: goc.ve,
};
