import { spec } from "./_td.mjs";
import goc, { nangBung } from "../ky/sun-cloud-bolt.mjs";
const DUR = 1020;
export default {
  y: "Mây ùn cao lên nuốt chửng mặt trời, các tia nắng thụt vào tắt dần, rồi mây xẹp xuống giáng tia sét thật xa, trời quang, mặt trời phồng lên nhô hẳn khỏi mây và bốn tia nắng bắn vọt ra lần lượt từ trái sang phải",
  spec: spec(DUR, nangBung(DUR, {
    set: { ty: "200O -3, 250L -3, 355F 2.7, 390L 2.7, 540G -.9, 700G 0", sy: "200O .82, 250L .82, 355F 1.1, 390L 1.1, 540G .96, 700G 1", tx: "200O .4, 250L .4, 355F -.4, 390L -.4, 540G 0" },
    may: { sy: "200O 1.2, 250L 1.2, 360F .82, 510O 1.05, 700G .98, 860G 1", sx: "200O .95, 250L .95, 360F 1.05, 510O .985, 700G 1", ty: "355L 0, 510O -.8, 700G .1, 860G 0" },
    mt: { ty: "200O 1.8, 250L 1.8, 500O -2, 560L -2, 760G .25, 920G 0", s: "200O .92, 290L .92, 490O 1.15, 560L 1.15, 760G .98, 910G 1" },
    tat: [15, 24], bung: [325, 42], vuon: (i) => [2, 1.6, 2, 1.6][i], ve: 820, kin: "30L 1, 400L 1, 760G 0",
  }), { tron: true }),
  ve: goc.ve,
};
