import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { veTranh } from "./image-minus.mjs";
// Chị em của image-minus: dấu trừ làm núi hụp và mặt trời tụt, dấu cộng làm núi trồi và mặt trời nhảy lên. Fill Duo dùng nguyên tranh của image-minus;
// ba style kia viền dừng ngay chỗ sườn núi chạm mép phải, nên sườn núi có đầu nét tròn riêng và đầu viền dài ngắn theo núi, hai đầu luôn trùng nhau.
const DUR = 860, CONG = "M19 1.6667V8.3333M22.3333 5H15.6667", M = { vien: [8.922, 11.5], vienT: [8.922, 11.5] };
const VIEN = "M11.8965 3.6667H6.3333C4.86 3.6667 3.6667 4.8607 3.6667 6.3333V17.6667C3.6667 19.1393 4.86 20.3333 6.3333 20.3333H17.6667C19.14 20.3333 20.3333 19.1393 20.3333 17.6667", CAO = 12.5333, DAI = 5.5627 + 11.3333 + 11.3333 + 4 * Math.PI + 17.6667 - CAO;
const SUON = "M1.8667 23.1347L13.1147 11.8853C14.156 10.844 15.844 10.844 16.8853 11.8853L20.3333 15.3333", NUI = SUON + "V29.3333H1.8667z", TRON = "M8.3333 11.3333a1.6666 1.6666 0 1 0 0-3.3333 1.6666 1.6666 0 0 0 0 3.3333";
const LONG = "M6.3333 3.6667H20.3333V17.6667a2.6667 2.6667 0 0 1-2.6667 2.6667H6.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667z", trong = (d) => den("khung", `M-53.3333-53.3333h130.6667v130.6667h-130.6667z${d}`, 'fill-rule="evenodd"');
// Lòng khung mở thêm sang phải tới mép ngoài, để đầu nét tròn của sườn núi không bị cắt.
const LONGR = "M6.3333 3.6667H21.3333V17.6667a2.6667 2.6667 0 0 1-2.6667 2.6667H6.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667z";
// Bản Fill: mảng núi lấn thêm 0,45 vào dưới viền, để cỡ nhỏ không hở sọc ở chỗ mảng giáp viền.
const LONGF = "M6.3333 3.6667H20.9333V17.6667a3.2667 3.2667 0 0 1-3.2667 3.2667H6.3333a3.2667 3.2667 0 0 1-3.2667-3.2667V6.3333z", NUIF = SUON + "L20.9333 16V29.3333H1.8667z";
const tranh = (nen, dau, long = LONG) => khoet(trong(long), nen) + khoet(trong(LONGR), net("nui", SUON), "s") + khoet(den("nui", NUI, 'stroke="#000" stroke-width="4.9333"'), mang("troi", TRON), "t") + net("yen", VIEN + "V15.3333") + net("vien", VIEN + `V${CAO}`, 1, AN) + dau;
// Khoảng hở 1,5 đi theo dấu, cộng góc tranh vốn khuyết đi theo tranh (nhỏ hơn chút để hai mép không chồng khít).
const HO = netDen("dau", CONG, 6) + netDen("khung", CONG, 5.8667), dau = (c) => net("dau", CONG, c);
// Núi trồi: [lúc, đường cong, độ cao]
const N = [[0, "L", 0], [300, "L", 0], [470, "O", -1.5333], [500, "L", -1.5333], [680, "G", 0.3333], [810, "G", 0]], ny = (f) => N.map(([t, e, y]) => `${t}${e} ${+f(y).toFixed(5)}`).join(", ");
const khung = { o: "4 21.3333", r: "285L 0, 445O 3, 475L 3, 650G -.8, 790G 0", tx: "285L 0, 445O -1, 475L -1, 650G .1333, 790G 0", ty: "285L 0, 445O .3333, 475L .3333, 650G 0" };
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật to, hích góc tranh lún xuống, núi trồi lên, mặt trời nhảy theo cao hơn, rồi tất cả lắng về chỗ",
  spec: spec(DUR, {
    dau: { o: "19 5", deu: 90, r: "150O -24, 175L -24, 430S 97, 590G 87.5, 730G 90", s: "150O .86, 175L .86, 390G 1.09, 590G .97, 730G 1", tx: "175L 0, 410G -.4667, 590G -.1333, 730G 0", ty: "175L 0, 410G 0, 590G .0667, 730G 0" },
    khung, yen: { ...khung, op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    vien: { o: "12 12", up: "khung", d: ny((y) => (15.3333 + y - CAO) / DAI), op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
    nui: { o: "12 20", up: "khung", ty: ny((y) => y) },
    troi: { o: "8.3333 9.6667", up: "khung", ty: "320L 0, 495O -2.1333, 520L -2.1333, 710G .3333, 830G 0" },
  }, { tron: true }),
  ve: {
    outline: tranh("", dau(2)),
    "outline-duo": tranh(mang("nui", NUI, 2, 'opacity=".3"'), dau(1)),
    fill: tranh(mang("nui", NUIF), dau(2), LONGF),
    "fill-duo": veTranh(M, HO, dau)["fill-duo"],
  },
};
