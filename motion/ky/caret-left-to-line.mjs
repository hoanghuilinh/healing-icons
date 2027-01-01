import { spec } from "./_dung.mjs";
import { bepMui, hamMoc, hinhTam, tamGiac, vach } from "./caret-down.mjs";
import { TOI, veCoVach } from "./caret-down-to-line.mjs";
// Gốc của caret giật từng nấc tới vạch. giat(D, { tx, sau, xoe, vong, quang }): tx là quãng dời (âm là sang trái), sau và xoe là độ dồn của cạnh đáy, vong là độ võng của vạch sang trái.
// Hướng khác: truyền T, V, H riêng (xem caret-right-to-line) và đổi dấu tx.
export const T = hinhTam(90, TOI), VACH = [[3.6667, 4.3333], [3.6667, 19.6667]];
export const giat = (D, { tx, sau, xoe, vong, quang }, { T: hinh = T, V = VACH, H = 90 } = {}) => spec(D, {
  ...tamGiac(D, hinh, "t", { o: "12 12", tx }, bepMui({ sau: hamMoc(sau, D), xoe: hamMoc(xoe, D) }), quang),
  ...vach(D, "v", V, H, hamMoc(vong, D)),
}, { tron: true });
export default {
  y: "Tua lùi: tam giác giật về bên trái một nấc rồi khựng, giật nấc nữa thì mũi đập vào vạch, thân dồn bẹp, vạch võng ra rồi đẩy trả",
  spec: giat(920, {
    tx: "150S 2.1, 172L 2.1, 262S .5, 325L .5, 412F -1.3, 458L -1.3, 560O -3.1, 578L -3.1, 722S .9, 890G 0",
    sau: "172L 0, 232S -1.1, 280S 1, 335S 0, 375S -1.4, 412S 0, 470O 1.7, 560L 1.7, 680S -.5, 790G 0",
    xoe: "232L 0, 280S .35, 335S 0, 412L 0, 470O .6, 560L .6, 680S -.15, 790G 0",
    vong: "458L 0, 560O 1.9, 600L 1.9, 715S -1, 820S .3, 900G 0", quang: [171, 791],
  }),
  ve: veCoVach({
    net: "M8.4427 13.1267 18.2867 19.3693C19.1747 19.932 20.3347 19.2947 20.3347 18.2427V5.7573C20.3347 4.7067 19.1747 4.068 18.2867 4.6307L8.4427 10.8733C7.6173 11.3973 7.6173 12.6013 8.4427 13.1253V13.1267Z",
    to: "M20.124 3.7133c-.7453-.4107-1.6533-.3827-2.372.0747L7.9067 10.0293c-.6787.4307-1.0827 1.1667-1.0827 1.9707s.4053 1.54 1.0827 1.9707l9.844 6.2427c.38.2413.8133.3627 1.2493.3627.3867 0 .7733-.096 1.124-.288.7467-.4107 1.2093-1.1947 1.2093-2.0453V5.7573c0-.8507-.464-1.6347-1.2093-2.0453Z",
  }, T, VACH),
};
