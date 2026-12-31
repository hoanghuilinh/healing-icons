import { spec, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { giay, veBanDo, DIA, QUANH_DIA } from "./map-check.mjs";
const dia = (c) => khoet(netDen("gio", "M18.6667 18.6667L20.8255 19.5533") + netDen("phut", "M18.6667 18.6667V16.3333"), mang("dau", DIA, c), "k");
// Kim chạy y như file-clock, calendar-clock. Dấu sát mép 24: lúc động giữ lùi vào 0,16; mặt đồng hồ nhích vào lòng bản đồ để có chỗ phồng.
const DUR = 960, T = 545, lui = (x) => `2L -.16, 95G -.16, 310G ${x}, ${T}L ${x}, ${T + 95}O -.16, 958.6L -.16, 959.3L 0`;
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, kim giờ nhích theo, đúng lúc điểm giờ mặt đồng hồ giật xuống làm bản đồ gợn sóng, các nếp gấp dồn lại lần lượt từ phải sang trái rồi phẳng ra",
  spec: spec(DUR, {
    ...giay(DUR, { cham: T, gap: 0.42, tre: 34, nhip: [[105, "O", 1], [260, "G", -0.2], [345, "G", 0]], rut: { phai: `100L 0, 310G .8, ${T}L .8, ${T + 95}O 0` } }),
    dau: { o: "18.6667 18.6667", s: `95O .9, 310G 1.08, ${T}L 1.08, ${T + 95}O .92, 810G 1`, tx: lui(-0.9), ty: lui(-1.2) },
    phut: { o: "18.6667 18.6667", up: "dau", r: `70O -16, ${T + 15}S 367, 730G 360` },
    gio: { o: "18.6667 18.6667", up: "dau", r: `95G -32, ${T + 15}S 5, 730G 0` },
  }, { tron: true }),
  ve: veBanDo({ phai: 10.9011, day: 10.3471, ...QUANH_DIA }, dia),
};
