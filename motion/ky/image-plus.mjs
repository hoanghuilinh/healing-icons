import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { veTranh } from "./image-minus.mjs";
// Chị em của image-minus: dấu trừ làm núi hụp và mặt trời tụt, dấu cộng làm núi trồi và mặt trời nhảy lên. Fill Duo dùng nguyên tranh của image-minus;
// ba style kia viền dừng ngay chỗ sườn núi chạm mép phải, nên sườn núi có đầu nét tròn riêng và đầu viền dài ngắn theo núi, hai đầu luôn trùng nhau.
const DUR = 860, CONG = "M14.25 1.25V6.25M16.75 3.75H11.75", M = { vien: [8.922, 11.5], vienT: [8.922, 11.5] };
const VIEN = "M8.92239 2.75H4.75C3.645 2.75 2.75 3.6455 2.75 4.75V13.25C2.75 14.3545 3.645 15.25 4.75 15.25H13.25C14.355 15.25 15.25 14.3545 15.25 13.25", CAO = 9.4, DAI = 4.172 + 8.5 + 8.5 + 3 * Math.PI + 13.25 - CAO;
const SUON = "M1.4 17.351L9.836 8.914C10.617 8.133 11.883 8.133 12.664 8.914L15.25 11.5", NUI = SUON + "V22H1.4z", TRON = "M6.25 8.5a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5";
const LONG = "M4.75 2.75H15.25V13.25a2 2 0 0 1-2 2H4.75a2 2 0 0 1-2-2V4.75a2 2 0 0 1 2-2z", trong = (d) => den("khung", `M-40-40h98v98h-98z${d}`, 'fill-rule="evenodd"');
// Lòng khung mở thêm sang phải tới mép ngoài, để đầu nét tròn của sườn núi không bị cắt.
const LONGR = "M4.75 2.75H16V13.25a2 2 0 0 1-2 2H4.75a2 2 0 0 1-2-2V4.75a2 2 0 0 1 2-2z";
// Bản Fill: mảng núi lấn thêm 0,45 vào dưới viền, để cỡ nhỏ không hở sọc ở chỗ mảng giáp viền.
const LONGF = "M4.75 2.75H15.7V13.25a2.45 2.45 0 0 1-2.45 2.45H4.75a2.45 2.45 0 0 1-2.45-2.45V4.75z", NUIF = SUON + "L15.7 12V22H1.4z";
const tranh = (nen, dau, long = LONG) => khoet(trong(long), nen) + khoet(trong(LONGR), net("nui", SUON), "s") + khoet(den("nui", NUI, 'stroke="#000" stroke-width="3.7"'), mang("troi", TRON), "t") + net("yen", VIEN + "V11.5") + net("vien", VIEN + `V${CAO}`, 1, AN) + dau;
// Khoảng hở 1,5 đi theo dấu, cộng góc tranh vốn khuyết đi theo tranh (nhỏ hơn chút để hai mép không chồng khít).
const HO = netDen("dau", CONG, 4.5) + netDen("khung", CONG, 4.4), dau = (c) => net("dau", CONG, c);
// Núi trồi: [lúc, đường cong, độ cao]
const N = [[0, "L", 0], [300, "L", 0], [470, "O", -1.35], [500, "L", -1.35], [680, "G", 0.25], [810, "G", 0]], ny = (f) => N.map(([t, e, y]) => `${t}${e} ${+f(y).toFixed(5)}`).join(", ");
const khung = { o: "3 16", r: "285L 0, 445O 3, 475L 3, 650G -.8, 790G 0", tx: "285L 0, 445O -.75, 475L -.75, 650G .1, 790G 0", ty: "285L 0, 445O .25, 475L .25, 650G 0" };
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật to, hích góc tranh lún xuống, núi trồi lên, mặt trời nhảy theo cao hơn, rồi tất cả lắng về chỗ",
  spec: spec(DUR, {
    dau: { o: "14.25 3.75", deu: 90, r: "150O -24, 175L -24, 430S 97, 590G 87.5, 730G 90", s: "150O .86, 175L .86, 390G 1.14, 590G .97, 730G 1", tx: "175L 0, 410G -.35, 590G -.1, 730G 0", ty: "175L 0, 410G 0, 590G .05, 730G 0" },
    khung, yen: { ...khung, op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    vien: { o: "9 9", up: "khung", d: ny((y) => (11.5 + y - CAO) / DAI), op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
    nui: { o: "9 15", up: "khung", ty: ny((y) => y) },
    troi: { o: "6.25 7.25", up: "khung", ty: "320L 0, 495O -1.6, 520L -1.6, 710G .25, 830G 0" },
  }, { tron: true }),
  ve: {
    outline: tranh("", dau(2)),
    "outline-duo": tranh(mang("nui", NUI, 2, 'opacity=".3"'), dau(1)),
    fill: tranh(mang("nui", NUIF), dau(2), LONGF),
    "fill-duo": veTranh(M, HO, dau)["fill-duo"],
  },
};
