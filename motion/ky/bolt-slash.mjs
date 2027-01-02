import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { chemNgam, KHE, VACH } from "./crosshairs-slash.mjs";
import { dai } from "./link-2-slash.mjs";
// Tia sét bị chém theo đường chéo: "tren" là nửa ngọn dính với vạch, "duoi" là nửa mũi. "n1" (vai phải), "n2" (sườn trái) là hai đoạn viền chỉ mọc ra lúc vạch đã rút.
const NGON = "M14.3333 9.6667H12.6654L13.0809 2.6491C13.0977 2.3643 12.7345 2.2312 12.5634 2.4595L4.0662 13.8001C3.9015 14.0199 4.0583 14.3333 4.333 14.3333H9.6669", MUI = "M11.0837 18.5725L10.9192 21.3509C10.9024 21.6357 11.2656 21.7688 11.4366 21.5405L19.9339 10.1999C20.0428 10.0545 20.0111 9.8681 19.8976 9.7585";
const NOI = [["n1", "M19.8976 9.7585C19.8376 9.7005 19.7576 9.6667 19.6671 9.6667H14.3333"], ["n2", "M11.0837 18.5725L11.3346 14.3333H9.6669"]];
const LONG = "M12.6654 9.6667L13.0807 2.6491C13.0975 2.3643 12.7343 2.2311 12.5632 2.4596L4.066 13.8001C3.9014 14.0199 4.0582 14.3333 4.3328 14.3333H11.3346L10.9192 21.3509C10.9024 21.6357 11.2656 21.7688 11.4366 21.5405L19.9339 10.1999C20.0986 9.98 19.9418 9.6667 19.6671 9.6667Z";
const KHOI = "M13.7264 8.6667H19.6675C20.1759 8.6667 20.6323 8.9487 20.8601 9.4031C21.0873 9.8575 21.0389 10.3927 20.7349 10.7989L12.237 22.1401C11.9877 22.4735 11.6069 22.6571 11.2103 22.6571C11.0611 22.6571 10.9102 22.6309 10.7637 22.5776C10.2259 22.3803 9.8874 21.8633 9.9213 21.2917L10.2735 15.3333H4.3325C3.8248 15.3333 3.3677 15.0513 3.1405 14.5969C2.9133 14.1425 2.9609 13.608 3.2656 13.2011L11.7629 1.8599C12.1055 1.4009 12.6992 1.2271 13.2363 1.4224C13.774 1.6197 14.1125 2.1367 14.0787 2.7083Z";
// Nửa ngọn lấn qua đường chéo ,8 để không hở sọc lúc liền (thân vạch che).
const nuaTren = (d, c) => khoet(den("tren", "M65.13 -40L-40 65.13H65.13Z"), mang("tren", d, c), "a"), nuaDuoi = (d, c, lo = KHE) => khoet(den("duoi", "M62.87 -40L-40 62.87V-40Z") + lo, mang("duoi", d, c), "b");
// Outline Duo: hình gốc không tô nhạt nửa mũi. Dải khoét rộng đi cùng vạch: vạch rút thì nửa mũi sáng dần, lưỡi chém tới đâu thì tắt tới đó.
const TAT = dai("khe", -4, 14);
const vien = net("tren", NGON) + net("duoi", MUI) + NOI.map(([p, d]) => net(p, d, 1, AN)).join("");
/** Bộ phận của bolt-slash, bản trong khung và bản tự do dùng chung. ngam: tham số của chemNgam; giat: track chung cho cả hai nửa tia sét; som: nét nối rút sớm thêm mấy ms trước lưỡi chém; cho: vai phải chờ thêm mấy ms cho vạch ra hẳn rồi mới nối. */
export const chemSet = (dur, ngam, giat, som = 0, cho = 0) => {
  const { V, bp: { tren, duoi, hat, vach, khe } } = chemNgam(dur, ngam);
  const noi = (tu, toi, tre = 0) => { const u = V.len(tu) + tre, v = V.xuong(toi) - 6 - som; return { o: "12 12", up: "duoi", d: `0L 1, ${u}L 1, ${u + 80 - tre}O 0, ${v}L 0, ${v + 26}L 1`, op: `0L 0, ${u}L 0, ${u + 1}L 1, ${v + 26}L 1, ${v + 27}L 0` }; };
  return { tren: { ...tren, ...giat }, duoi: { ...duoi, ...giat }, hat, vach, khe, n1: noi(12.6, 13.2, cho), n2: noi(7.6, 8.4) };
};
const DUR = 900;
export default {
  y: "Vạch rút về góc thì điện nối lại, tia sét liền thân co rúm lên trên rồi giáng xuống hai nhát, nhát sau vừa đánh thì vạch chém phập ngang thân, nửa mũi đứt lìa văng ra rồi khớp về",
  spec: spec(DUR, chemSet(DUR, { a: 375, b: 465, khoa: [375, 455], co: 0.97, ra: 0.85, xoay: 9 }, { sy: "60L 1, 160O .8, 190L .8, 262F 1.03, 325O .86, 342L .86, 405F 1.03, 450O 1", sx: "60L 1, 160O 1.1, 190L 1.1, 262F .93, 325O 1.07, 342L 1.07, 405F .96, 450O 1", r2: "60L 0, 160O -9, 190L -9, 262F 7, 325O 6, 342L 6, 405F -3, 450O 0", ty2: "60L 0, 160O -1.7, 190L -1.7, 262F 0, 325O -1.6, 342L -1.6, 405F 0" }, 8, 14), { tron: true }),
  ve: {
    outline: vien + net("vach", VACH, 2),
    "outline-duo": mo(0.3, nuaTren(LONG, 2), nuaDuoi(LONG, 2, TAT)) + vien + net("vach", VACH),
    fill: nuaTren(KHOI, 1) + nuaDuoi(KHOI, 1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, nuaTren(KHOI, 2), nuaDuoi(KHOI, 2)) + net("vach", VACH),
  },
};
