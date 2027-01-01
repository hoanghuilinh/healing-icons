import { spec } from "./_dung.mjs";
import { bepMui, hamMoc, hinhTam, tamGiac, vach, veTam, veVach } from "./caret-down.mjs";
import { TU } from "./caret-down-from-line.mjs";
// Gốc của caret bật tường: đáy nghiêng đập góc trên vào vạch nên vạch võng lệch về phía đó (CHO) và dạt theo, rồi hất vật đi xoáy chiều ngược lại.
// batTuong(D, { r, tx, mui, xoe, vong, dat, quang }): vong, dat dương là sang phải (ra xa tam giác).
export const T = hinhTam(90, TU), VACH = [[20.3333, 4.3333], [20.3333, 19.6667]], CHO = 0.37;
export const batTuong = (D, { r, tx, mui, xoe, vong, dat, quang }) => spec(D, {
  ...tamGiac(D, T, "t", { o: "15 12", r, tx }, bepMui({ mui: hamMoc(mui, D), xoe: hamMoc(xoe, D) }), quang),
  ...vach(D, "v", VACH, 270, hamMoc(vong, D), { cho: CHO, cung: { tx: dat } }),
}, { tron: true });
const P = {
  net: "M4.4427 13.1267 14.2867 19.3693C15.1747 19.932 16.3347 19.2947 16.3347 18.2427V5.7573C16.3347 4.7067 15.1747 4.068 14.2867 4.6307L4.4427 10.8733C3.6173 11.3973 3.6173 12.6013 4.4427 13.1253V13.1267Z",
  to: "M16.1253 3.7133c-.7467-.412-1.656-.384-2.3747.0733L3.9067 10.0293c-.6787.4307-1.0827 1.1667-1.0827 1.9707s.4053 1.54 1.0827 1.9707l9.844 6.2427c.3813.2413.8147.3613 1.2493.3613.3867 0 .7747-.096 1.1253-.2893.7453-.4107 1.208-1.1933 1.208-2.044V5.7573c0-.8507-.4627-1.6347-1.208-2.044Z",
}, k = veTam(P, "t", { T }), v = (c) => veVach("v", VACH, c, { H: 270, cho: CHO });
export default {
  y: "Như quả bóng bật tường: tam giác ngả lưng đập góc trên vào vạch, thân bẹp lại, vạch võng lệch rồi hất nó bay xoáy sang trái",
  spec: batTuong(900, {
    r: "190F 7.5, 345L 7.5, 475S -5, 640S 1.2, 800G 0", tx: "190F .05, 235L .05, 325S .9, 345L .9, 530S -2.5, 570L -2.5, 750S .5, 870G 0",
    mui: "188L 0, 250O 1.5, 335L 1.5, 425S -1, 540S 0", xoe: "188L 0, 250O .5, 335L .5, 430S -.3, 560G 0",
    vong: "235L 0, 325S 1.4, 352L 1.4, 465S -1.3, 575S .5, 690G 0", dat: "235L 0, 325S .9, 352L .9, 465S -.4, 590G 0", quang: [187, 561],
  }),
  ve: { outline: v(2) + k.outline, "outline-duo": k["outline-duo"] + v(1), fill: v(2) + k.fill, "fill-duo": v(1) + k["fill-duo"] },
};
