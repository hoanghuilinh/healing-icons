import { spec } from "./_td.mjs";
import goc, { A, B, chumCheo, yen } from "../ky/arrows-cross.mjs";
const DUR = 1150;
// Cú huých: mũi sau chui qua đội mũi trước nhích theo và chao đi; khe hở trong mặt nạ (qt) dời cùng.
const HUYCH = { x: "350L 0, 400O .9, 550S -.4, 700S 0", y: "350L 0, 400O .9, 550S -.4, 700S 0", nghieng: "350L 0, 416.67O 7, 566.67S -5, 716.67S 2, 850S 0" };
export default {
  y: "Mũi sau rút gươm ra hẳn ngoài góc trên trái, mũi trước phóng vọt qua khung, rồi mũi sau đâm vút chui bên dưới, huých mũi trước nẩy lên chao qua chao lại, ló ra tít góc dưới, cả hai trượt về gác chéo lên nhau",
  spec: spec(DUR, {
    yen: yen(DUR), qt: { o: "12 12", tx: HUYCH.x, ty: HUYCH.y },
    ...chumCheo(DUR, [
      { p: "a", H: A, tam: A.dai / 2, moc: { mui: "66.67S -1.5, 166.67F 4.4, 216.67O 5.5, 350L 5.5, 616.67S -.7, 866.67S 0", duoi: "66.67S -.8, 83.33L -.8, 200F 2.4, 266.67O 4, 400L 4, 666.67S -.7, 883.33S 0", cup: "66.67L 0, 150F 8, 233.33O -6, 383.33S 0", ...HUYCH } },
      { p: "b", H: B, moc: { mui: "42L 0, 258.67S -19, 300L -19, 400F 5, 450O 6.9, 550L 6.9, 800S -.7, 983.33S 0", duoi: "42L 0, 258.67S -7, 300L -7, 416.67F 2, 500O 2.8, 550L 2.8, 816.67S -.7, 1000S 0", cup: "50L 0, 116.67S 45, 216.67L 45, 283.33S 0, 350S 45, 383.33L 45, 450S -6, 616.67S 0" } },
    ]),
  }, { tron: true }),
  ve: goc.ve,
};
