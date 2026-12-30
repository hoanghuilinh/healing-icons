import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chamNhay } from "./window-download.mjs";
// Cửa sổ kéo sập như cửa trượt: phần đầu ("khung", "dau": cạnh trên, thanh tiêu đề, hai chấm) trượt lên xuống, góc dưới trái ("day") đứng yên,
// cạnh trái ("canh") chỉ dài ngắn theo chiều dọc nên nét luôn đủ dày. Các mảnh chỉ gối nhau 0,2 cho mép nét không có khấc, trong ruột có lưỡi nối dài cho khỏi hở sọc.
const DAU = "M1 4.95V4.75C1 3.23 2.233 2 3.75 2H14.25C15.767 2 17 3.23 17 4.75V7.75H15.5V4.75C15.5 4.06 14.94 3.5 14.25 3.5H3.75C3.06 3.5 2.5 4.06 2.5 4.75V4.95ZM1.35 4.75H2.15V6.6H1.35Z", VACH = "M1.75 7.75H16.25", DAY = "M1 13.05H2.5V13.25C2.5 13.94 3.061 14.5 3.75 14.5H7.75A.75.75 0 0 1 7.75 16H3.75C2.233 16 1 14.77 1 13.25ZM1.35 13.25V11.4H2.15V13.25Z";
const doc = (p, y) => mang(p, `M1 ${y}H2.5V13.25H1Z`, 1, AN);
const CANG = "M12.25 13.75V12.25C12.25 11.42 12.922 10.75 13.75 10.75C14.578 10.75 15.25 11.42 15.25 12.25V13.75", KHOA = "M15.75 13.75H11.75C11.198 13.75 10.75 14.2 10.75 14.75V16.25C10.75 16.8 11.198 17.25 11.75 17.25H15.75C16.302 17.25 16.75 16.8 16.75 16.25V14.75C16.75 14.2 16.302 13.75 15.75 13.75Z";
const KHOAT = "M11.75 13H15.75A1.75 1.75 0 0 1 17.5 14.75V16.25A1.75 1.75 0 0 1 15.75 18H11.75A1.75 1.75 0 0 1 10 16.25V14.75A1.75 1.75 0 0 1 11.75 13Z";
const tron = (x, y) => `M${x} ${y - 1}a1 1 0 1 0 0 2a1 1 0 1 0 0-2`, lo = (p, x, y) => den(`${p}1`, tron(x, y)) + den(`${p}2`, tron(x + 3, y));
const cham = (x) => mang(`c${x < 5 ? 1 : 2}`, `M${x} 4.5a.75.75 0 1 0 0 1.5a.75.75 0 1 0 0-1.5`);
const ho = (p, d, w) => netDen(p, d, w).replace('fill="none"', 'fill="#000"');
// Góc khuyết vốn có của lòng cửa sổ đứng yên, hẹp hơn khoảng hở đi theo khoá một chút để hai mép không chồng khít.
const HO = ho("cang", CANG, 4.5) + ho("khoa", KHOA, 4.5) + ho("yen", CANG, 4.3) + ho("yen", KHOA, 4.3);
const DUR = 900, T = 470;
const khoa = (c, to) => net("cang", CANG, c) + (to ? mang("khoa", KHOAT, c) : net("khoa", KHOA, c));
// Lúc nghỉ là một nét liền của hình gốc ("nghi"); hai phần chồng nhau chỉ hiện lúc chạy để mép nét không có khấc.
const TRUOT = `140L 0, 300O -.8, ${T - 60}L -.8, ${T}F -.2, ${T + 85}O 1.3, ${T + 110}L 1.3, ${T + 245}G -.2, ${T + 360}G 0`, dai = (h) => TRUOT.replace(/ (-?[\d.]+)(?=,|$)/g, (_, v) => ` ${(1 - v / h).toFixed(4)}`);
const LIEN = "M16.25 7.75V4.75C16.25 3.65 15.355 2.75 14.25 2.75H3.75C2.645 2.75 1.75 3.65 1.75 4.75V13.25C1.75 14.35 2.645 15.25 3.75 15.25H7.75", TO = "M14.25 2H3.75C2.233 2 1 3.23 1 4.75V8H17V4.75C17 3.23 15.767 2 14.25 2Z";
const vien = net("nghi", LIEN) + mang("day", DAY, 1, AN) + doc("canh", 4.75) + mang("dau", DAU, 1, AN) + net("khung", VACH) + cham(4.25) + cham(6.75);
const CHAY = `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0`, NGHI = `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1`;
export default {
  y: "Càng khoá bật mở thì cửa sổ được nhả, đầu cửa sổ trượt hé lên, rồi càng khoá sập mạnh xuống kéo đầu cửa sổ sập theo như cửa trượt đóng lại, nảy về chỗ, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    // Đáy khoá chạm 18 nên lúc động giữ lùi vào 0,12 đến 0,35.
    khoa: { o: "13.75 18", ty: `2L -.12, 60G -.28, 130L -.28, 300O -.32, 385L -.32, ${T}F -.4, ${T + 265}L -.4, 835G -.12, 898L -.12, 899L 0`, sy: `125O .87, 285O 1, ${T}L 1, ${T + 70}O .84, ${T + 125}L .85, ${T + 265}G 1` },
    cang: { o: "15.25 13.75", up: "khoa", r: `130G 0, 315S 38, 390G 37, ${T}F 0`, ty: `130G 0, 300S -.45, 390L -.45, ${T}F 0` },
    khung: { o: "9 2", ty: TRUOT },
    canh: { o: "1.75 13.25", op: CHAY, sy: dai(8.5) }, canhf: { o: "1.75 13.25", op: CHAY, sy: dai(5.45) },
    nghi: { o: "9 9", op: NGHI }, day: { o: "9 9", op: CHAY }, dau: { o: "9 9", up: "khung", op: CHAY },
    ...chamNhay(T + 20, T + 100),
  }, { tron: true }),
  ve: {
    outline: vien + khoa(2),
    "outline-duo": mang("khung", "M1.75 4.75C1.75 3.65 2.645 2.75 3.75 2.75H14.25C15.355 2.75 16.25 3.65 16.25 4.75V7.75H1.75V4.75Z", 2, 'opacity=".3"') + mang("khoa", KHOA, 2, 'opacity=".3"') + vien + khoa(1),
    fill: khoet(lo("t", 4, 5), mang("nghi", "M7.75 14.5H3.75C3.061 14.5 2.5 13.939 2.5 13.25V8H17V4.75C17 3.23 15.767 2 14.25 2H3.75C2.233 2 1 3.23 1 4.75V13.25C1 14.77 2.233 16 3.75 16H7.75C8.164 16 8.5 15.66 8.5 15.25C8.5 14.84 8.164 14.5 7.75 14.5Z") + mang("dau", TO + "M1.35 8V9.8H2.15V8Z", 1, AN)) + mang("day", DAY, 1, AN) + doc("canhf", 7.8) + khoa(2, 1),
    // Lòng cửa sổ luồn dưới thanh tiêu đề nên thanh nhích lên không hở sọc.
    "fill-duo": khoet(HO + lo("d", 3.5, 4.5), mang("long", "M1 5.9H17V13.25C17 14.77 15.77 16 14.25 16H3.75C2.231 16 1 14.768 1 13.25Z", 2, 'opacity=".4"')) + khoet(lo("d", 3.5, 4.5), mang("khung", "M14.25 2H3.75C2.233 2 1 3.233 1 4.75V7H17V4.75C17 3.233 15.767 2 14.25 2Z"), "t") + khoa(1, 1),
  },
};
