import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chamNhay } from "./window-download.mjs";
// Cửa sổ kéo sập như cửa trượt: phần đầu ("khung", "dau": cạnh trên, thanh tiêu đề, hai chấm) trượt lên xuống, góc dưới trái ("day") đứng yên,
// cạnh trái ("canh") chỉ dài ngắn theo chiều dọc nên nét luôn đủ dày. Các mảnh chỉ gối nhau 0,2 cho mép nét không có khấc, trong ruột có lưỡi nối dài cho khỏi hở sọc.
const DAU = "M1.3333 6.6V6.3333C1.3333 4.3067 2.9773 2.6667 5 2.6667H19C21.0227 2.6667 22.6667 4.3067 22.6667 6.3333V10.3333H20.6667V6.3333C20.6667 5.4133 19.92 4.6667 19 4.6667H5C4.08 4.6667 3.3333 5.4133 3.3333 6.3333V6.6ZM1.8 6.3333H2.8667V8.8H1.8Z", VACH = "M2.3333 10.3333H21.6667", DAY = "M1.3333 17.4H3.3333V17.6667C3.3333 18.5867 4.0813 19.3333 5 19.3333H10.3333A1 1 0 0 1 10.3333 21.3333H5C2.9773 21.3333 1.3333 19.6933 1.3333 17.6667ZM1.8 17.6667V15.2H2.8667V17.6667Z";
const doc = (p, y) => mang(p, `M1.3333 ${y}H3.3333V17.6667H1.3333Z`, 1, AN);
const CANG = "M16.3333 18.3333V16.3333C16.3333 15.2267 17.2293 14.3333 18.3333 14.3333C19.4373 14.3333 20.3333 15.2267 20.3333 16.3333V18.3333", KHOA = "M21 18.3333H15.6667C14.9307 18.3333 14.3333 18.9333 14.3333 19.6667V21.6667C14.3333 22.4 14.9307 23 15.6667 23H21C21.736 23 22.3333 22.4 22.3333 21.6667V19.6667C22.3333 18.9333 21.736 18.3333 21 18.3333Z";
const KHOAT = "M15.6667 17.3333H21A2.3333 2.3333 0 0 1 23.3333 19.6667V21.6667A2.3333 2.3333 0 0 1 21 24H15.6667A2.3333 2.3333 0 0 1 13.3333 21.6667V19.6667A2.3333 2.3333 0 0 1 15.6667 17.3333Z";
const tron = (x, y) => `M${x} ${y - 1.3333}a1.3333 1.3333 0 1 0 0 2.6667a1.3333 1.3333 0 1 0 0-2.6667`, lo = (p, x, y) => den(`${p}1`, tron(x, y)) + den(`${p}2`, tron(x + 4, y));
const cham = (x) => mang(`c${x < 5 ? 1 : 2}`, `M${x} 6a1 1 0 1 0 0 2a1 1 0 1 0 0-2`);
const ho = (p, d, w) => netDen(p, d, w).replace('fill="none"', 'fill="#000"');
// Góc khuyết vốn có của lòng cửa sổ đứng yên, hẹp hơn khoảng hở đi theo khoá một chút để hai mép không chồng khít.
const HO = ho("cang", CANG, 6) + ho("khoa", KHOA, 6) + ho("yen", CANG, 5.7333) + ho("yen", KHOA, 5.7333);
const DUR = 900, T = 470;
const khoa = (c, to) => net("cang", CANG, c) + (to ? mang("khoa", KHOAT, c) : net("khoa", KHOA, c));
// Lúc nghỉ là một nét liền của hình gốc ("nghi"); hai phần chồng nhau chỉ hiện lúc chạy để mép nét không có khấc.
const TRUOT = `140L 0, 300O -1.0667, ${T - 60}L -1.0667, ${T}F -.2667, ${T + 85}O 1.7333, ${T + 110}L 1.7333, ${T + 245}G -.2667, ${T + 360}G 0`, dai = (h) => TRUOT.replace(/ (-?[\d.]+)(?=,|$)/g, (_, v) => ` ${(1 - v / h).toFixed(4)}`);
const LIEN = "M21.6667 10.3333V6.3333C21.6667 4.8667 20.4733 3.6667 19 3.6667H5C3.5267 3.6667 2.3333 4.8667 2.3333 6.3333V17.6667C2.3333 19.1333 3.5267 20.3333 5 20.3333H10.3333", TO = "M19 2.6667H5C2.9773 2.6667 1.3333 4.3067 1.3333 6.3333V10.6667H22.6667V6.3333C22.6667 4.3067 21.0227 2.6667 19 2.6667Z";
const vien = net("nghi", LIEN) + mang("day", DAY, 1, AN) + doc("canh", 6.3333) + mang("dau", DAU, 1, AN) + net("khung", VACH) + cham(5.6667) + cham(9);
const CHAY = `0L 0, 1L 1, ${DUR - 3}L 1, ${DUR - 2}L 0`, NGHI = `0L 1, 1L 0, ${DUR - 3}L 0, ${DUR - 2}L 1`;
export default {
  y: "Càng khoá bật mở thì cửa sổ được nhả, đầu cửa sổ trượt hé lên, rồi càng khoá sập mạnh xuống kéo đầu cửa sổ sập theo như cửa trượt đóng lại, nảy về chỗ, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    // Đáy khoá chạm 24 nên lúc động giữ lùi vào 0,12 đến 0,35.
    khoa: { o: "18.3333 24", ty: `2L -.16, 60G -.3733, 130L -.3733, 300O -.4267, 385L -.4267, ${T}F -.5333, ${T + 265}L -.5333, 835G -.16, 898L -.16, 899L 0`, sy: `125O .87, 285O 1, ${T}L 1, ${T + 70}O .84, ${T + 125}L .85, ${T + 265}G 1` },
    cang: { o: "20.3333 18.3333", up: "khoa", r: `130G 0, 315S 38, 390G 37, ${T}F 0`, ty: `130G 0, 300S -.6, 390L -.6, ${T}F 0` },
    khung: { o: "12 2.6667", ty: TRUOT },
    canh: { o: "2.3333 17.6667", op: CHAY, sy: dai(11.3333) }, canhf: { o: "2.3333 17.6667", op: CHAY, sy: dai(7.2667) },
    nghi: { o: "12 12", op: NGHI }, day: { o: "12 12", op: CHAY }, dau: { o: "12 12", up: "khung", op: CHAY },
    ...chamNhay(T + 20, T + 100),
  }, { tron: true }),
  ve: {
    outline: vien + khoa(2),
    "outline-duo": mang("khung", "M2.3333 6.3333C2.3333 4.8667 3.5267 3.6667 5 3.6667H19C20.4733 3.6667 21.6667 4.8667 21.6667 6.3333V10.3333H2.3333V6.3333Z", 2, 'opacity=".3"') + mang("khoa", KHOA, 2, 'opacity=".3"') + vien + khoa(1),
    fill: khoet(lo("t", 5.3333, 6.6667), mang("nghi", "M10.3333 19.3333H5C4.0813 19.3333 3.3333 18.5853 3.3333 17.6667V10.6667H22.6667V6.3333C22.6667 4.3067 21.0227 2.6667 19 2.6667H5C2.9773 2.6667 1.3333 4.3067 1.3333 6.3333V17.6667C1.3333 19.6933 2.9773 21.3333 5 21.3333H10.3333C10.8853 21.3333 11.3333 20.88 11.3333 20.3333C11.3333 19.7867 10.8853 19.3333 10.3333 19.3333Z") + mang("dau", TO + "M1.8 10.6667V13.0667H2.8667V10.6667Z", 1, AN)) + mang("day", DAY, 1, AN) + doc("canhf", 10.4) + khoa(2, 1),
    // Lòng cửa sổ luồn dưới thanh tiêu đề nên thanh nhích lên không hở sọc.
    "fill-duo": khoet(HO + lo("d", 4.6667, 6), mang("long", "M1.3333 7.8667H22.6667V17.6667C22.6667 19.6933 21.0267 21.3333 19 21.3333H5C2.9747 21.3333 1.3333 19.6907 1.3333 17.6667Z", 2, 'opacity=".4"')) + khoet(lo("d", 4.6667, 6), mang("khung", "M19 2.6667H5C2.9773 2.6667 1.3333 4.3107 1.3333 6.3333V9.3333H22.6667V6.3333C22.6667 4.3107 21.0227 2.6667 19 2.6667Z"), "t") + khoa(1, 1),
  },
};
