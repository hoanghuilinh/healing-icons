import { spec } from "./_dung.mjs";
import { hinhTam, hamMoc, tamGiac, vach, veTam, veVach } from "./caret-down.mjs";
import { TOI } from "./caret-down-to-line.mjs";
// Miếng gảy và dây đàn: mũi khều dây căng ra rồi tuột, dây rung tắt dần. gay(D, { r, tx, ty, vong, cho }), veGay(cho): vong dương là dây bị kéo sang phải, cho là chỗ mũi móc dây (0 đầu trên, 1 đầu dưới).
// Khe mũi tới dây lúc khều khoảng 2,15 + vong - tx, nên tx và vong phải chung mốc suốt lúc còn móc nhau.
export const T = hinhTam(270, TOI), VACH = [[20.3333, 4.3333], [20.3333, 19.6667]], CHO = 0.64, P = {
  net: "M15.5573 10.8733 5.7147 4.632c-.888-.5627-2.048.0747-2.048 1.1267V18.2427c0 1.0507 1.16 1.6893 2.048 1.1267l9.844-6.2427c.8253-.524.8253-1.728 0-2.252Z",
  to: "M16.0933 10.0293h0L6.2493 3.7867c-.7187-.4573-1.6293-.484-2.372-.0747-.7467.4107-1.2093 1.1947-1.2093 2.0453V18.2427c0 .8507.464 1.6347 1.2093 2.0453.3507.1933.7373.288 1.124.288.4347 0 .868-.1213 1.2493-.3627l9.8453-6.2427c.6787-.4307 1.0827-1.1667 1.0827-1.9707s-.4053-1.54-1.0827-1.9707Z",
};
export const veGay = (cho = CHO) => { const k = veTam(P, "t", { T }), v = (c) => veVach("v", VACH, c, { H: 270, cho }); return { outline: v(2) + k.outline, "outline-duo": k["outline-duo"] + v(1), fill: v(2) + k.fill, "fill-duo": v(1) + k["fill-duo"] }; };
export const gay = (D, { vong, cho = CHO, ...cung }) => spec(D, {
  ...tamGiac(D, T, "t", { o: "8 12", ...cung }),
  ...vach(D, "v", VACH, 270, hamMoc(vong, D), { cho }),
}, { tron: true });
export default {
  y: "Như miếng gảy đàn: tam giác ngóc mũi lùi lên, quặp xuống móc mũi vào dây, kéo căng dây sang phải rồi tuột ra, dây bật về rung bần bật tắt dần",
  spec: gay(940, {
    r: "165S -10, 300S -7, 460S 9, 575S 12, 830S -1.5, 920G 0", ty: "165S -1.75, 300S -1.4, 460S 1.5, 575S 2.2, 830S -.3, 920G 0",
    tx: "165S -1.5, 300S .9, 460S 3.15, 475L 3.15, 590S -1.2, 830S .2, 920G 0",
    vong: "300L 0, 460S 2.3, 483L 2.3, 590S -1.2, 665S .9, 740S -.6, 815S .35, 900S 0",
  }),
  ve: veGay(),
};
