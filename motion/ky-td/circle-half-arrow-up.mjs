import goc, { batO } from "../ky/circle-half-arrow-up.mjs";
export default {
  y: "Như bật ô rồi bị gió bốc: mái vòm cụp sát ôm lấy mũi tên, tên chọc vọt lên bật bung mái và kéo cả ô bay khỏi mặt đất, rồi ô đung đưa thả mình rơi xuống như chiếc dù",
  spec: batO(1080, {
    ten: {
      mui: "190S -4, 210L -4, 445S 6.6, 485L 6.6, 880S -.4, 1000G 0",
      duoi: "190S -1.6, 210L -1.6, 455S 5.6, 485L 5.6, 880S -.4, 1000G 0",
      xoe: "190S -21, 210L -21, 445S -3, 485L 4, 880S 0, 1000G 0",
    },
    vom: {
      cup: "190S 20.5, 255L 20.5, 470S -9, 520L -9, 880S 3, 1000G 0",
      dat: "190S -2, 235L -2, 440S 4.4, 500L 4.4, 880S -.3, 1000G 0",
      xoay: "480L 0, 620S 7, 790S -5, 920S 0", truc: [12, 7.6667],
    },
  }),
  ve: goc.ve,
};
