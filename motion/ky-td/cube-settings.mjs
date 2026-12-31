import { spec } from "./_td.mjs";
import goc, { nacRang } from "../ky/cube-settings.mjs";
const L = [300, 410, 520, 630];
export default {
  y: "Bánh răng vặn ngược lấy đà rồi nhích đúng bốn răng, mỗi răng khựng một cái và hích khối hộp nẩy cao dần, cú cuối tung hộp bay hẳn lên lắc ngược lại giữa không trung rồi rơi phịch xuống bẹp một cái",
  spec: spec(1100, {
    rang: { o: "18.6667 18.3333", deu: 45, r: nacRang(175, L), s: "145O .84, 185L .84, 340G 1.08, 660L 1.08, 830G .97, 950G 1", tx: "185L 0, 340G .6, 660L .6, 860G 0", ty: "145O .4, 235L .4, 340G .5, 660L .5, 860G 0" },
    hop: {
      o: "4 20", ty: "145O .5, 235L .5, 295O -.6, 350F .4, 400O -1.3, 460F .3, 510O -2.1, 570F .2, 700O -3.6, 730L -3.6, 860F 0",
      r: "235L 0, 295O -3, 350F 0, 400O -5, 460F 0, 510O -7, 570F 0, 670O -13, 860S 0", tx: "570L 0, 690O -.6, 860F 0",
      sy: "145O .86, 235L .86, 295O 1, 860L 1, 920O .85, 1010G 1.02, 1080G 1", sx: "860L 1, 920O 1.05, 1010G .99, 1080G 1",
    },
  }, { tron: true }),
  ve: goc.ve,
};
