import { spec } from "./_td.mjs";
import goc, { A, B, chumCheo, yen } from "../ky/arrows-cross.mjs";
const DUR = 1150;
// Cú huých: mũi sau chui qua đội mũi trước nhích theo và chao đi; khe hở trong mặt nạ (qt, qc) đi cùng.
const HUYCH = { x: "400L 0, 450O .9, 600S -.5, 750S 0", y: "400L 0, 450O .9, 600S -.5, 750S 0", nghieng: "400L 0, 466.67O 7, 616.67S -5, 766.67S 2, 900S 0" };
export default {
  y: "Mũi sau rút gươm ra hẳn ngoài góc trên trái, mũi trước phóng vọt qua khung, rồi mũi sau đâm vút chui bên dưới, huých mũi trước nẩy lên chao qua chao lại, ló ra tít góc dưới, cả hai trượt về gác chéo lên nhau",
  spec: spec(DUR, {
    yen: yen(DUR), qt: { o: "12 12", tx: HUYCH.x, ty: HUYCH.y }, qc: { o: "12 12", tx: HUYCH.x, ty: HUYCH.y, r: HUYCH.nghieng },
    ...chumCheo(DUR, [
      { p: "a", H: A, tam: A.dai / 2, moc: { mui: "66.67S -1.5, 166.67F 5, 216.67O 6.4, 383.33L 6.4, 650S -.7, 866.67S 0", duoi: "66.67S -.8, 83.33L -.8, 200F 2.4, 266.67O 4, 400L 4, 666.67S -.7, 883.33S 0", cup: "66.67L 0, 150F 8, 233.33O -6, 383.33S 0", ...HUYCH } },
      { p: "b", H: B, moc: { mui: "83.33L 0, 283.33S -19, 333.33L -19, 433.33F 5, 483.33O 6.9, 600L 6.9, 850S -.7, 1033.33S 0", duoi: "83.33L 0, 283.33S -7, 333.33L -7, 450F 2, 550O 4.5, 600L 4.5, 866.67S -.7, 1050S 0", cup: "83.33L 0, 166.67S 18, 266.67S 0, 333.33L 0, 400S 20, 433.33L 16, 500O -6, 666.67S 0" } },
    ]),
  }, { tron: true }),
  ve: goc.ve,
};
