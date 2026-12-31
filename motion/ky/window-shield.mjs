import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { chamNhay } from "./window-download.mjs";
import { KHIEN, NUA, hoKhien } from "./file-shield.mjs";
// Cánh cửa sổ khép quanh bản lề ở cạnh trái: nhìn thẳng thì cạnh phải ("phai", "canh") trượt vào, đoạn ngang ở giữa ("ngang") chỉ ngắn lại theo chiều ngang nên nét luôn đủ dày.
// Các mảnh chỉ gối nhau 0,2 cho mép nét không có khấc, trong ruột có lưỡi nối dài cho khỏi hở sọc.
const DAI = 14, TRAI = "M5.2667 2.6667H5C2.9747 2.6667 1.3333 4.308 1.3333 6.3333V17.6667C1.3333 19.6907 2.9747 21.3333 5 21.3333H11.0149A1 1 0 0 0 11.0149 19.3333H5C4.0787 19.3333 3.3333 18.5867 3.3333 17.6667V6.3333C3.3333 5.4133 4.0787 4.6667 5 4.6667H5.2667ZM5 3.1333V4.2H7.6V3.1333Z", PHAI = "M19 2.6667C21.024 2.6667 22.6667 4.308 22.6667 6.3333V10.3333A1 1 0 0 1 21.6667 11.3333H19V9.3333H20.6667V6.3333C20.6667 5.4133 19.92 4.6667 19 4.6667ZM19.1333 3.1333V4.2H16.4V3.1333ZM19.1333 9.8V10.8667H16.4V9.8Z";
const giua = (y, h, x = 5) => mang("ngang", `M${x} ${y}H19.2667V${y + h}H${x}Z`, 1, AN);
const tron = (x, y) => `M${x} ${y - 1.3333}a1.3333 1.3333 0 1 0 0 2.6667a1.3333 1.3333 0 1 0 0-2.6667`, lo = (p, x, y) => den(`${p}1`, tron(x, y)) + den(`${p}2`, tron(x + 4, y));
const cham = (x) => mang(`c${x < 6.6667 ? 1 : 2}`, `M${x} 6a1 1 0 1 0 0 2a1 1 0 1 0 0-2`);
const DUR = 880, T = 345, G = T + 170, X = 18.6667, Y = 14.3333;
// Lúc nghỉ là nét liền và mảng liền của hình gốc ("nghi"); các phần chồng nhau chỉ hiện lúc chạy để mép không có khấc.
const LIEN = "M21.6667 10.3333V6.3333C21.6667 4.8667 20.4733 3.6667 19 3.6667H5C3.5267 3.6667 2.3333 4.8667 2.3333 6.3333V17.6667C2.3333 19.1333 3.5267 20.3333 5 20.3333H11.0149", CHAY = `0L 0, 1L 1, ${DUR - 3}L 1, ${DUR - 2}L 0`, NGHI = `0L 1, 1L 0, ${DUR - 3}L 0, ${DUR - 2}L 1`;
const THAN = "V17.6667C1.3333 19.6907 2.9747 21.3333 5 21.3333H11C11.552 21.3333 12 20.88 12 20.3333C12 19.7867 11.552 19.3333 11 19.3333H5C4.0787 19.3333 3.3333 18.5867 3.3333 17.6667V10.6667";
const vien = net("nghi", LIEN) + net("nghi", "M2.3333 10.3333H21.6667") + mang("trai", TRAI, 1, AN) + giua(2.6667, 2) + giua(9.3333, 2, 2.1333) + mang("canh", PHAI, 1, AN) + cham(5.6667) + cham(9);
const khien = (c) => mang("khien", NUA(X, Y), c) + net("khien", KHIEN(X, Y), c);
const KHEP = `${T}L 0, ${T + 95}O -3.0667, ${G}L -3.0667, ${G + 175}G .3333, ${G + 290}G 0`, ngan = KHEP.replace(/ (-?[\d.]+)(?=,|$)/g, (_, v) => ` ${(1 + v / DAI).toFixed(4)}`);
const NHAC = `${T}L 0, ${T + 95}O -.8, ${G}L -.8, ${G + 170}G .16, ${G + 285}G 0`;
export default {
  y: "Khiên thu nhỏ ngả ra sau rồi giơ phắt lên chắn và dừng gấp, cửa sổ khép cánh lại quanh bản lề bên trái để núp sau khiên, khiên hạ về thì cánh cửa sổ mở ra, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    // Đáy khiên chạm 24 nên lúc động giữ lùi vào 0,12.
    khien: { o: "18.6667 19.1333", r: `150O 17, 190L 17, ${T}F -4, ${T + 70}O 1.5, ${T + 130}G 0`, s: `150O .8, 190L .8, ${T}F 1.06, ${G}L 1.06, ${G + 170}G .97, ${G + 270}G 1`, tx: `150O .2667, 190L .2667, ${T}F -.7333, ${G}L -.7333, ${G + 170}G 0`, ty: `2L -.16, 150O .9333, 190L .9333, ${T}F -.8, ${T + 70}O -1.1333, ${G}G -1.0667, ${G + 170}G -.16, 780L -.16, 878G -.1333, 879L 0` },
    khung: { o: "2.3333 12", ty: NHAC },
    phai: { o: "21.6667 6.6667", ty: NHAC, tx: KHEP },
    ngang: { o: "5 6.6667", up: "khung", op: CHAY, sx: ngan },
    nghi: { o: "12 12", op: NGHI }, trai: { o: "12 12", up: "khung", op: CHAY }, canh: { o: "12 12", up: "phai", op: CHAY },
    ...chamNhay(T + 25, T + 110),
  }, { tron: true }),
  ve: {
    outline: vien + khien(2),
    "outline-duo": khoet(den("phai", "M21.6667 0H40V24H21.6667Z"), mang("khung", "M2.3333 6.3333C2.3333 4.8667 3.5267 3.6667 5 3.6667H19C20.4733 3.6667 21.6667 4.8667 21.6667 6.3333V10.3333H2.3333V6.3333Z", 2, 'opacity=".3"')) + vien + khien(1),
    fill: khoet(lo("t", 5.3333, 6.6667), mang("nghi", `M19 2.6667H5C2.9747 2.6667 1.3333 4.308 1.3333 6.3333${THAN}H21.6667C22.2187 10.6667 22.6667 10.2187 22.6667 9.6667V6.3333C22.6667 4.308 21.024 2.6667 19 2.6667Z`) + mang("trai", `M5.2667 2.6667H5C2.9747 2.6667 1.3333 4.308 1.3333 6.3333${THAN}H5.2667ZM5 3.4667V9.8667H7.7333V3.4667Z`, 1, AN) + giua(2.6667, 8) + mang("canh", "M19 2.6667C21.024 2.6667 22.6667 4.308 22.6667 6.3333V9.6667C22.6667 10.2187 22.2187 10.6667 21.6667 10.6667H19ZM19.1333 3.4667V9.8667H16.2667V3.4667Z", 1, AN)) + khien(2),
    "fill-duo": khoet(hoKhien(X, Y) + hoKhien(X, Y, "khung", 0.16) + den("phai", "M22.6667 0H40V24H22.6667Z") + lo("d", 4.6667, 6), mang("khung", "M1.3333 8.2667H24V21.3333H5C2.9747 21.3333 1.3333 19.6907 1.3333 17.6667Z", 2, 'opacity=".4"')) + khoet(lo("d", 4.6667, 6), mang("nghi", "M19 2.6667H5C2.9773 2.6667 1.3333 4.3107 1.3333 6.3333V9.3333H22.6667V6.3333C22.6667 4.3107 21.0227 2.6667 19 2.6667Z") + mang("trai", "M5.2667 2.6667H5C2.9773 2.6667 1.3333 4.3107 1.3333 6.3333V9.3333H5.2667ZM5 3.4667V8.5333H7.7333V3.4667Z", 1, AN) + giua(2.6667, 6.6667) + mang("canh", "M19 2.6667C21.0227 2.6667 22.6667 4.3107 22.6667 6.3333V9.3333H19ZM19.1333 3.4667V8.5333H16.2667V3.4667Z", 1, AN), "t") + khien(1),
  },
};
