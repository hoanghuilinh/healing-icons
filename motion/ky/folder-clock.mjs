import { spec, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { thuMuc } from "./folder-bookmark.mjs";
const DIA = "M13 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8", dia = (c) => khoet(netDen("gio", "M13 14L14.6191 14.665") + netDen("phut", "M13 14V12.25"), mang("dau", DIA, c), "k");
const DUR = 960, T = 565;
// Đồng hồ chạy y như file-clock và calendar-clock. Đáy dấu chạm 18 nên lúc động giữ lùi vào 0,12.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, kim giờ nhích theo, đúng lúc điểm giờ thì mặt đồng hồ giật, thư mục nảy lên bật hé nắp rồi đậy lại",
  spec: spec(DUR, {
    than: { o: "9 16", ty: `${T}L 0, 655O -.9, 765F .2, 885G 0` },
    lung: { o: "9 9", up: "than", sy: `${T}L 1, 665O 1.1, 775F .98, 890G 1` },
    truoc: { o: "9 16", up: "than", sy: `${T}L 1, 665O .9, 775F 1.02, 890G 1` },
    dau: { o: "13 14", s: `95O .9, 310G 1.06, ${T}L 1.06, 660O .93, 810G 1`, ty: `95O -.12, 310G -.4, ${T}L -.4, 660O -.12, 958.6L -.12, 959.3L 0` },
    phut: { o: "13 14", up: "dau", r: "95O -16, 585S 367, 760G 360" },
    gio: { o: "13 14", up: "dau", r: "95G -32, 585S 4, 760G 0" },
  }, { tron: true }),
  ve: thuMuc({
    lung: 8.516, vai: "M15.726 8.516C15.609 7.523 14.774 6.75 13.75 6.75", day: 6.876, ho: den("dau", "M13 8.75a5.25 5.25 0 1 0 0 10.5a5.25 5.25 0 1 0 0-10.5"),
    nen: "M13.75 6.75C14.855 6.75 15.75 7.645 15.75 8.75V9.2373C15.5972 9.14887 15.4195 9.1597 15.2578 9.08594C14.5552 8.65189 13.8128 8.5 13 8.5C9.96251 8.5 7.5 10.9623 7.5 14C7.5 14.3777 7.53873 14.7464 7.61142 15.1027C7.63599 15.2232 7.43297 15.25 7.31005 15.25H4.25C3.145 15.25 2.25 14.355 2.25 13.25V8.75C2.25 7.645 3.145 6.75 4.25 6.75H13.75Z",
    khuyet: "M13 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11",
  }, dia),
};
