import { datO, roi } from "./position-bottom.mjs";
export const H = { hop: [3.6667, 3.6667, 8.3333, 20.3333], cham: ["c20", "c30", "c40", "c41", "c42", "c43", "c24", "c34", "c44"] };
export default {
  y: "Lính gác ngủ gật: tấm đứng tựa mép trái gật gù một cái, rồi gục dần sang phải, đầu cụng hất chấm trên nẩy lên, giật mình bật dậy ngửa phắt đập lưng bẹp vào mép trái, chấm lăn về, tấm phồng lại đứng nghiêm",
  ...datO(940, H, {
    o: { o: "7.3333 20.6667", r: `120S 4.5, 180S 2.5, 360S 16, 390L 16, ${roi(390, 16, 495, -1)}, 550L -1, 690S .8, 810S 0`, tx: `180L 0, 360S 1.4, 390L 1.4, ${roi(390, 1.4, 495, -1.4)}, 560L -1.4, 700S .35, 820S 0` },
    dang: { r: "485L 0, 525O 1.5, 560L 1.5, 690S -.4, 810S 0", t: "485L 0, 525O -.7, 560L -.7, 690S 0", b: "485L 0, 525O -.7, 560L -.7, 690S 0" },
  }),
};
