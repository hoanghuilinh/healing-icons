import { spec } from "./_dung.mjs";
import { bepMui, hamMoc, hinhTam, tamGiac, vach, veTam, veVach } from "./caret-down.mjs";
import { TU } from "./caret-down-from-line.mjs";
// Vạch búng: vạch tự cong ra sau rồi quật vào lưng tam giác, lệch xuống nửa dưới (CHO) nên vật bốc đầu.
// bung(D, { r, tx, sau, xoe, vong, dat, quang }): vong dương là cong ra sau (trái), âm là quật tới; chạm lưng khi vong khoảng -.8.
export const T = hinhTam(270, TU), VACH = [[3.6667, 4.3333], [3.6667, 19.6667]], CHO = 0.6;
export const bung = (D, { r, tx, sau, xoe, vong, dat, quang }) => spec(D, {
  ...tamGiac(D, T, "t", { o: "9 12", r, tx }, bepMui({ sau: hamMoc(sau, D), xoe: hamMoc(xoe, D) }), quang),
  ...vach(D, "v", VACH, 90, hamMoc(vong, D), { cho: CHO, cung: dat ? { tx: dat } : {} }),
}, { tron: true });
const k = veTam({
  net: "M19.5573 10.8733 9.7147 4.632c-.888-.5627-2.048.0747-2.048 1.1267V18.2427c0 1.0507 1.16 1.6893 2.048 1.1267l9.844-6.2427c.8253-.524.8253-1.728 0-2.252Z",
  to: "M20.0933 10.0293h0L10.2493 3.7867c-.7187-.4573-1.6293-.484-2.372-.0747-.7467.4107-1.2093 1.1947-1.2093 2.0453V18.2427c0 .8507.464 1.6347 1.2093 2.0453.3507.1933.7373.288 1.124.288.4347 0 .868-.1213 1.2493-.3627l9.8453-6.2427c.6787-.4307 1.0827-1.1667 1.0827-1.9707s-.4053-1.54-1.0827-1.9707Z",
}, "t", { T }), v = (c) => veVach("v", VACH, c, { H: 90, cho: CHO });
export default {
  y: "Như ngón tay búng: vạch cong ra sau búng nhẹ vào lưng tam giác làm nó giật mình, cong nữa thật sâu rồi búng mạnh, tam giác bốc đầu văng sang phải, vạch rung lại",
  spec: bung(920, {
    vong: "95S 1.2, 110L 1.2, 185S -.8, 330S 2.3, 355L 2.3, 445S -.85, 495S -1.7, 600S .9, 710S -.4, 820G 0",
    tx: "180L 0, 250S .8, 350S -.1, 440L -.1, 585S 2.6, 610L 2.6, 815S -.25, 905G 0", r: "180L 0, 250S -3, 350S 0, 440L 0, 580S -10, 610L -10, 805S 2, 900G 0",
    sau: "438L 0, 480O 1.2, 580S -.4, 690G 0", xoe: "438L 0, 480O .4, 580S -.1, 690G 0", quang: [437, 691],
  }),
  ve: { outline: v(2) + k.outline, "outline-duo": k["outline-duo"] + v(1), fill: v(2) + k.fill, "fill-duo": v(1) + k["fill-duo"] },
};
