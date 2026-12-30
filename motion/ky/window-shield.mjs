import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { chamNhay } from "./window-download.mjs";
import { KHIEN, NUA, hoKhien } from "./file-shield.mjs";
// Cánh cửa sổ khép quanh bản lề ở cạnh trái: nhìn thẳng thì cạnh phải ("phai", "canh") trượt vào, đoạn ngang ở giữa ("ngang") chỉ ngắn lại theo chiều ngang nên nét luôn đủ dày.
// Các mảnh chỉ gối nhau 0,2 cho mép nét không có khấc, trong ruột có lưỡi nối dài cho khỏi hở sọc.
const DAI = 10.5, TRAI = "M3.95 2H3.75C2.231 2 1 3.231 1 4.75V13.25C1 14.768 2.231 16 3.75 16H8.2612A.75.75 0 0 0 8.2612 14.5H3.75C3.059 14.5 2.5 13.94 2.5 13.25V4.75C2.5 4.06 3.059 3.5 3.75 3.5H3.95ZM3.75 2.35V3.15H5.7V2.35Z", PHAI = "M14.25 2C15.768 2 17 3.231 17 4.75V7.75A.75.75 0 0 1 16.25 8.5H14.25V7H15.5V4.75C15.5 4.06 14.94 3.5 14.25 3.5ZM14.35 2.35V3.15H12.3V2.35ZM14.35 7.35V8.15H12.3V7.35Z";
const giua = (y, h, x = 3.75) => mang("ngang", `M${x} ${y}H14.45V${y + h}H${x}Z`, 1, AN);
const tron = (x, y) => `M${x} ${y - 1}a1 1 0 1 0 0 2a1 1 0 1 0 0-2`, lo = (p, x, y) => den(`${p}1`, tron(x, y)) + den(`${p}2`, tron(x + 3, y));
const cham = (x) => mang(`c${x < 5 ? 1 : 2}`, `M${x} 4.5a.75.75 0 1 0 0 1.5a.75.75 0 1 0 0-1.5`);
const DUR = 880, T = 345, G = T + 170, X = 14, Y = 10.75;
// Lúc nghỉ là nét liền và mảng liền của hình gốc ("nghi"); các phần chồng nhau chỉ hiện lúc chạy để mép không có khấc.
const LIEN = "M16.25 7.75V4.75C16.25 3.65 15.355 2.75 14.25 2.75H3.75C2.645 2.75 1.75 3.65 1.75 4.75V13.25C1.75 14.35 2.645 15.25 3.75 15.25H8.2612", CHAY = `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0`, NGHI = `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1`;
const THAN = "V13.25C1 14.768 2.231 16 3.75 16H8.25C8.664 16 9 15.66 9 15.25C9 14.84 8.664 14.5 8.25 14.5H3.75C3.059 14.5 2.5 13.94 2.5 13.25V8";
const vien = net("nghi", LIEN) + net("nghi", "M1.75 7.75H16.25") + mang("trai", TRAI, 1, AN) + giua(2, 1.5) + giua(7, 1.5, 2.2) + mang("canh", PHAI, 1, AN) + cham(4.25) + cham(6.75);
const khien = (c) => mang("khien", NUA(X, Y), c) + net("khien", KHIEN(X, Y), c);
const KHEP = `${T - 15}L 0, ${T + 95}O -2.3, ${G}L -2.3, ${G + 175}G .25, ${G + 290}G 0`, ngan = KHEP.replace(/ (-?[\d.]+)(?=,|$)/g, (_, v) => ` ${(1 + v / DAI).toFixed(4)}`);
const NHAC = `${T - 15}L 0, ${T + 95}O -.6, ${G}L -.6, ${G + 170}G .12, ${G + 285}G 0`;
export default {
  y: "Khiên thu nhỏ ngả ra sau rồi giơ phắt lên chắn và dừng gấp, cửa sổ khép cánh lại quanh bản lề bên trái để núp sau khiên, khiên hạ về thì cánh cửa sổ mở ra, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    // Đáy khiên chạm 18 nên lúc động giữ lùi vào 0,12.
    khien: { o: "14 14.35", r: `150O 17, 190L 17, ${T}F -4, ${T + 70}O 1.5, ${T + 130}G 0`, s: `150O .8, 190L .8, ${T}F 1.06, ${G}L 1.06, ${G + 170}G .97, ${G + 270}G 1`, tx: `150O .2, 190L .2, ${T}F -.55, ${G}L -.55, ${G + 170}G 0`, ty: `2L -.12, 150O .7, 190L .7, ${T}F -.6, ${T + 70}O -.85, ${G}G -.8, ${G + 170}G -.12, 780L -.12, 878G -.1, 879L 0` },
    khung: { o: "1.75 9", ty: NHAC },
    phai: { o: "16.25 5", ty: NHAC, tx: KHEP },
    ngang: { o: "3.75 5", up: "khung", op: CHAY, sx: ngan },
    nghi: { o: "9 9", op: NGHI }, trai: { o: "9 9", up: "khung", op: CHAY }, canh: { o: "9 9", up: "phai", op: CHAY },
    ...chamNhay(T + 25, T + 110),
  }, { tron: true }),
  ve: {
    outline: vien + khien(2),
    "outline-duo": khoet(den("phai", "M16.25 0H30V18H16.25Z"), mang("khung", "M1.75 4.75C1.75 3.65 2.645 2.75 3.75 2.75H14.25C15.355 2.75 16.25 3.65 16.25 4.75V7.75H1.75V4.75Z", 2, 'opacity=".3"')) + vien + khien(1),
    fill: khoet(lo("t", 4, 5), mang("nghi", `M14.25 2H3.75C2.231 2 1 3.231 1 4.75${THAN}H16.25C16.664 8 17 7.664 17 7.25V4.75C17 3.231 15.768 2 14.25 2Z`) + mang("trai", `M3.95 2H3.75C2.231 2 1 3.231 1 4.75${THAN}H3.95ZM3.75 2.6V7.4H5.8V2.6Z`, 1, AN) + giua(2, 6) + mang("canh", "M14.25 2C15.768 2 17 3.231 17 4.75V7.25C17 7.664 16.664 8 16.25 8H14.25ZM14.35 2.6V7.4H12.2V2.6Z", 1, AN)) + khien(2),
    "fill-duo": khoet(hoKhien(X, Y) + hoKhien(X, Y, "khung", 0.12) + den("phai", "M17 0H30V18H17Z") + lo("d", 3.5, 4.5), mang("khung", "M1 6.2H18V16H3.75C2.231 16 1 14.768 1 13.25Z", 2, 'opacity=".4"')) + khoet(lo("d", 3.5, 4.5), mang("nghi", "M14.25 2H3.75C2.233 2 1 3.233 1 4.75V7H17V4.75C17 3.233 15.767 2 14.25 2Z") + mang("trai", "M3.95 2H3.75C2.233 2 1 3.233 1 4.75V7H3.95ZM3.75 2.6V6.4H5.8V2.6Z", 1, AN) + giua(2, 5) + mang("canh", "M14.25 2C15.767 2 17 3.233 17 4.75V7H14.25ZM14.35 2.6V6.4H12.2V2.6Z", 1, AN), "t") + khien(1),
  },
};
