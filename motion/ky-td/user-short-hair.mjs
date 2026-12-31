import { spec } from "./_td.mjs";
import goc, { mai } from "../ky/user-short-hair.mjs";
export default {
  y: "Cúi hít một hơi thật sâu, rồi ngửa cổ thổi phù, đầu nhấc bổng, hai mái lần lượt dựng ngược lên cong vút, phấp phới so le, hết hơi thì đầu rơi về, từng mái sập xuống trán, rẽ ngôi gọn lại",
  spec: spec(980, {
    dau: { o: "12 14.6667", ty: "175G .7, 225L .7, 385O -3, 545L -3, 700G .5, 860G 0", sy: "175G .97, 225L .97, 385O 1.03, 545L 1.03, 700G .96, 860G 1", r: "175G 7, 225L 7, 385O -9, 545L -9, 710G 2, 860G 0", tx: "175G .6, 225L .6, 385O -.6, 545L -.6, 710G .1, 860G 0" },
    ...mai(980, {
      trai: { r: "185L 0, 395G 92, 452S 78, 505S 88, 706G -.5, 805G 4, 900G 0", s: "185L 1, 395G 1.36, 505L 1.36, 690G 1" },
      ngont: { r: "190L 0, 418G 100, 458S 86, 497S 92, 708G 0", s: "190L 1, 418G 1.36, 497L 1.36, 708G 1" },
      phai: { r: "232L 0, 434G -50, 490S -66, 542S -46, 708G .5, 815G -4, 910G 0", s: "232L 1, 434G 1.36, 542L 1.36, 708G 1" },
      ngonp: { r: "240L 0, 444G -88, 480S -98, 514S -84, 708G 0", s: "240L 1, 444G 1.36, 514L 1.36, 708G 1" },
    }),
    vai: { o: "12 22.3333", sy: "175G .84, 225L .84, 395O 1.2, 545L 1.2, 725G .93, 870G 1", sx: "175G 1.04, 225L 1.04, 395O .95, 545L .95, 725G 1.02, 870G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
