import { spec } from "./_dung.mjs";
import { bepMui, hamMoc, hinhTam, tamGiac, vach } from "./caret-down.mjs";
import { TOI, veCoVach } from "./caret-down-to-line.mjs";
// Cử tạ hai nhịp: vạch là đòn tạ, mũi đỡ ở giữa nên giữa vồng lên, hai đầu trĩu. cu(D, { ty, r, mui, xoe, sau, vong, dat, quang }): vong dương là vạch cong lên, dat dời cả vạch (âm là lên), tối đa 1.
// Khe mũi tới vạch là 2,15 + vong - dat + ty + mui (ty âm là lên): lúc còn đỡ nhau thì mọi dãy phải chung mốc.
export const T = hinhTam(180, TOI), VACH = [[4.3333, 3.6667], [19.6667, 3.6667]];
export const cu = (D, { ty, r, mui, xoe, sau = "0L 0", vong, dat, quang }) => spec(D, {
  ...tamGiac(D, T, "t", { o: "12 20", ty, r }, bepMui({ mui: hamMoc(mui, D), xoe: hamMoc(xoe, D), sau: hamMoc(sau, D) }), quang),
  ...vach(D, "v", VACH, 180, hamMoc(vong, D), { cung: { ty: dat } }),
}, { tron: true });
export default {
  y: "Như cử tạ hai nhịp: tam giác thụp xuống, kê mũi dưới đòn đẩy lên lưng chừng thì bị đòn đè bẹp trở lại, gồng lấy sức rồi bật thẳng người tống đòn cong vút lên quá đầu, run run giữ rồi hạ xuống",
  spec: cu(960, {
    ty: "135S 2.4, 235S -1, 295S -1.8, 405S 0, 435L 0, 570S -2.7, 650L -2.7, 815S .35, 930G 0",
    mui: "235L 0, 295S 0, 405S 1.1, 435L 1.1, 570S -.5, 650L -.5, 760S 0", xoe: "295L 0, 405S .7, 435L .7, 570S -.5, 650L -.5, 760S 0",
    r: "540L 0, 590S 3.5, 635S -3.5, 685S 2, 750S 0",
    vong: "235L 0, 295S .65, 405S -1.45, 435L -1.45, 570S 1.8, 650L 1.8, 815S -.5, 930G 0", dat: "235L 0, 295S -.15, 405S .7, 435L .7, 570S -.6, 650L -.6, 815S .2, 930G 0",
    quang: [294, 761],
  }),
  ve: veCoVach({
    net: "M10.8733 8.4427 4.632 18.2853c-.5627.888.0747 2.048 1.1267 2.048H18.2427c1.0507 0 1.6893-1.16 1.1267-2.048l-6.2427-9.844c-.524-.8253-1.728-.8253-2.252 0Z",
    to: "M13.9707 7.9067c-.4307-.6787-1.1667-1.0827-1.9707-1.0827s-1.54.4053-1.9707 1.0827L3.7867 17.7507c-.4547.7187-.4827 1.6293-.0733 2.3747s1.1933 1.208 2.044 1.208H18.2427c.8507 0 1.6347-.4627 2.044-1.208s.3827-1.656-.0733-2.3747l-6.2427-9.844Z",
  }, T, VACH),
};
