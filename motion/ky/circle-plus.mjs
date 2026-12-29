import { spec, net, mang, khoet } from "./_dung.mjs";
const VONG = "M9 16.25C13.0041 16.25 16.25 13.0041 16.25 9C16.25 4.99594 13.0041 1.75 9 1.75C4.99594 1.75 1.75 4.99594 1.75 9C1.75 13.0041 4.99594 16.25 9 16.25Z", DIA = "M9 1C4.589 1 1 4.589 1 9s3.589 8 8 8 8-3.589 8-8S13.411 1 9 1Z";
const CONG = "M5.75 9H12.25M9 5.75V12.25";
const RANH = `<path data-part="cong" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${CONG}"/>`;
export default {
  y: "Dấu cộng thu lại vặn ngược lấy đà, rồi xoay bật to ra một phần tư vòng đẩy vòng tròn nới theo, cả hai khớp về chỗ",
  spec: spec(840, {
    vong: { o: "9 9", s: "160O .94, 280L .94, 450O 1.1, 640G .985, 780G 1" },
    cong: { o: "9 9", deu: 90, r: "150O -32, 430S 98, 610G 90", s: "150O .82, 390S 1.2, 450L 1.2, 640G .98, 780G 1" },
  }),
  ve: {
    outline: net("vong", VONG) + net("cong", CONG, 2),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + net("vong", VONG) + net("cong", CONG),
    fill: khoet(RANH, mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + net("cong", CONG),
  },
};
