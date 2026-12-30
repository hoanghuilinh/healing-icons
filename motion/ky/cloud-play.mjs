import { spec, net, mang, khoet, den } from "./_dung.mjs";
const MAY = "M13.464 6.891C13.278 4.577 11.362 2.75 9 2.75a4.5 4.5 0 0 0-4.5 4.5c0 .35.049.686.124 1.013a2.993 2.993 0 0 0 .126 5.987h7.75a3.75 3.75 0 0 0 3.75-3.75 3.74 3.74 0 0 0-2.786-3.609", TAM = "M10.715 8.482 8.407 7.097a.605.605 0 0 0-.916.518v2.771c0 .47.513.76.916.518l2.308-1.385a.605.605 0 0 0 0-1.037";
const KHOI = "M14.146 6.327C13.704 3.864 11.535 2 9 2a5.256 5.256 0 0 0-5.25 5.25q0 .192.017.39A3.73 3.73 0 0 0 1 11.25 3.754 3.754 0 0 0 4.75 15h7.75c2.481 0 4.5-2.019 4.5-4.5a4.495 4.495 0 0 0-2.854-4.173", TAMD = "m11.336 8.594-2.98-1.739c-.52-.304-1.183.06-1.183.65v3.48c0 .59.662.955 1.183.65l2.98-1.738a.75.75 0 0 0 0-1.303";
export default {
  y: "Nút phát lùi lại nén người lấy đà rồi lao tới, mũi nhọn đi trước, chóp mây bị cuốn phồng theo hướng đó, đáy mây bám chỗ, rồi cả hai về",
  spec: spec(860, {
    // Gốc ở cạnh sau của tam giác: lúc lùi thì nén, lúc lao thì vươn, dừng thì cạnh sau dồn tới.
    play: { o: "7.5 9", tx: "175O -1.3, 210L -1.3, 330F .9, 430O 2.1, 470G 2.1, 640G -.25, 780G 0", sx: "175O .82, 210L .82, 330F 1.14, 430O 1, 640G 1", sy: "175O 1.04, 210L 1.04, 330F .94, 430O 1, 640G 1" },
    may: { o: "9 15", k: "175O 3, 260G 3, 465S -8, 500G -8, 680G 1.5, 820G 0", sx: "175O .98, 260G .98, 465S 1.02, 680G 1", sy: "175O .94, 260G .94, 465S 1.06, 500G 1.06, 680G .99, 820G 1" },
  }),
  ve: {
    outline: mang("play", TAM, 2) + net("may", MAY),
    "outline-duo": mang("may", MAY, 2, 'opacity=".3"') + mang("play", TAM) + net("may", MAY),
    fill: khoet(den("play", TAM), mang("may", KHOI)),
    "fill-duo": mang("may", KHOI, 2, 'opacity=".4"') + mang("play", TAMD),
  },
};
