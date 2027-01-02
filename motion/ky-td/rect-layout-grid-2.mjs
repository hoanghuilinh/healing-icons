import { thoiBe } from "../ky/rect-layout-grid-2.mjs";
export default {
  y: "Ống bễ thổi lò: hai vạch ngang là hai tay bễ, há rộng ở vách trái hút vách dọc nhích vào, rồi bóp kẹp lại, luồng hơi phụt phồng vách dọc sang phải ép cột phải hẹp dí, cả khung bị thổi văng sang phải hếch đầu, cột bật trả vách về, khung giật lùi rồi đứng yên",
  ...thoiBe(1000, {
    be: "135S -.85, 170L -.85, 315G 1.15, 480L 1.15, 660S -.35, 820S 0", day: "135S -1, 205L -1, 390G 2.8, 490L 2.8, 680S -1.2, 850S 0", phong: "205L 0, 305S 2.25, 330L 2.25, 405S .75, 490L .75, 590S -1.5, 820S 0",
    khung: { tx: "225L 0, 455S 4.4, 500L 4.4, 715S -1, 880S 0", r: "225L 0, 430S -6, 500L -6, 700S 2, 870S 0" },
  }),
};
