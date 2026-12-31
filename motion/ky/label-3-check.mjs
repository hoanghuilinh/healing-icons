import { spec, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { timTheo, veTim } from "./heart-2-lock.mjs";
// ---- Dùng chung cho nhãn cứng có dấu ở góc (label-3-*, label-*): cả tấm nhãn dời và xoay liền khối, không co giãn, không uốn; hai đầu nét viền dài ngắn theo dấu nên khe quanh dấu luôn bằng hình gốc.
// Bộ máy là timTheo, veTim của quả tim ở heart-2-lock.mjs (đọc chú thích ở đó), vật chuyển động mang tên bộ phận "tim".
//   const H = nhan3(4.3333), bp = nhanTheo(DUR, H, { quay: "12 12", nhan: { r, tx, ty }, bp: { <bộ phận của dấu> }, dau: [["bộ phận", "đường vẽ"]...], nghi: [đầu nét thứ nhất, đầu nét thứ hai lúc nghỉ], khe });
//   spec: spec(DUR, bp, { tron: true }), ve: veNhan(H, { yen, ho, lo }, (màu, style) => dấu)
// quay: tâm xoay của nhãn. khe: 4 khi dấu là nét 2, 3 khi dấu là mảng tô (đo từ đường giữa nét viền). ho(style): khoảng hở quanh dấu trong mặt nạ (nét 6, hay mảng viền thêm nét 4).
// Nhãn khác (label-*, tag-*) tự khai hình cùng dạng với nhan3: phai và trai là hai nửa viền cùng đi từ một điểm (nằm giữa một cạnh thẳng, đừng chọn mũi nhọn: hai đầu tròn gặp nhau ở góc để lại vết khấc) vòng hai bên và gặp nhau dưới dấu, chỉ dùng M L C; nen là lòng kín; khoi là bản tô kín.
// lo: đường vẽ lỗ xỏ dây (chấm tô ở ba style, lỗ khoét ở Fill), đi liền với nhãn.
/** Nhãn mũi nhọn quay sang phải, không có lỗ. x: hoành độ cạnh trái (3.6667 ở check và slash, 4.3333 ở minus và plus). */
export const nhan3 = (x) => {
  const n = (v) => +(x + v).toFixed(4), GOC = `L${n(0)} 16.3333C${n(0)} 17.8067 ${n(1.1933)} 19 ${n(2.6667)} 19`, TREN = `L17.7333 5.4947C17.48 5.1813 17.1 5 16.6973 5L${n(2.6667)} 5C${n(1.1933)} 5 ${n(0)} 6.1933 ${n(0)} 7.6667`, DUOI = "L17.7333 18.5053C17.48 18.8187 17.1 19 16.6973 19";
  return {
    phai: `M20.3667 15.2527${DUOI}L${n(2.6667)} 19`, trai: `M20.3667 15.2527L23 12${TREN}${GOC}`, nen: `M23 12${TREN}${GOC}L16.6973 19C17.1 19 17.48 18.8187 17.7333 18.5053Z`,
    khoi: `M23.7773 11.3704L18.5117 4.8672C18.0664 4.3157 17.4063 4 16.6979 4H${n(2.6667)}C${n(0.6446)} 4 ${n(-1)} 5.6445 ${n(-1)} 7.6667V16.3333C${n(-1)} 18.3555 ${n(0.6446)} 20 ${n(2.6667)} 20H16.6979C17.4061 20 18.0664 19.6843 18.5104 19.1348L23.7773 12.6296C24.0743 12.2624 24.0743 11.7376 23.7773 11.3704Z`,
  };
};
/** Bộ phận của nhãn và dấu, xem đầu file. */
export const nhanTheo = (dur, H, { quay, nhan, ...them }) => timTheo(dur, { ...H, mui: quay }, { tim: nhan, ...them });
/** Bốn style của nhãn và dấu, xem đầu file. */
export const veNhan = (H, { yen, ho, lo }, dau) => veTim(H, { yen, ho: (s) => ho(s) + (lo && s === "fill" ? den("tim", lo) : "") }, (c, s) => dau(c, s) + (lo && s !== "fill" ? mang("tim", lo, c) : ""));

// ---- label-3-check: đĩa tích là cái đinh đóng tấm bảng chỉ đường vào tường, bảng quạt quanh đinh ----
// Fill Duo gốc vẽ đĩa thấp hơn 1,3333.
const X = "6.6667", Y = (s) => (s === "fill-duo" ? 17.3333 : 16), dia = (y) => `M${X} ${+(y - 5.3333).toFixed(4)}a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667Z`, tich = (y) => `M4.3333 ${y}L6 ${+(y + 1.6667).toFixed(4)}L9 ${+(y - 1.6667).toFixed(4)}`;
// Vành đĩa để đo khe, viết bằng bốn cung C.
const VANH = "M6.6667 10.6667C9.6122 10.6667 12 13.0545 12 16C12 18.9455 9.6122 21.3333 6.6667 21.3333C3.7212 21.3333 1.3333 18.9455 1.3333 16C1.3333 13.0545 3.7212 10.6667 6.6667 10.6667";
const H = nhan3(3.6667);
/** Đóng đinh bảng chỉ đường, bản trong khung và bản tự do dùng chung. */
export const dongDinh = (dur, nhan, dia, tich) => nhanTheo(dur, H, { quay: "6.6667 16", nhan, bp: { dia: { o: "6.6667 16", ...dia }, tich: { o: "6 17.6667", up: "dia", ...tich } }, dau: [["dia", VANH]], nghi: [[14.4324, 19], [3.6667, 8.2344]], khe: 3 });
const DUR = 870, T = 305;
export default {
  y: "Đĩa tích nhấc khỏi tường làm tấm bảng chỉ đường lỏng ra gục mũi xuống, đĩa đóng phập vào đuôi như đầu đinh, nét tích quất ra và mũi bảng giật nảy lên, quạt qua quạt lại quanh đinh rồi đứng yên",
  spec: spec(DUR, dongDinh(DUR,
    { r: `190S 4, ${T}L 4, ${T + 105}O -13, ${T + 140}L -13, ${T + 285}G 4.5, ${T + 410}G -1.5, ${T + 510}G 0`, tx: `190S -.6, ${T}L -.6, ${T + 105}O 0, ${T + 140}L 0, ${T + 285}G -.6, ${T + 410}G 0` },
    { s: `170G 1.1, 215L 1.1, ${T}F .9, ${T + 45}O .88, ${T + 210}G 1.02, ${T + 320}G 1`, r: `170G -11, 215L -11, ${T}F 0`, tx: `170G .2, 215L .2, ${T}F 0`, ty: `170G -.7, 215L -.7, ${T}F .3, ${T + 210}G 0` },
    { d: `160S .3, ${T}L .3, ${T + 120}O 0`, s: `${T}L 1, ${T + 120}O 1.12, ${T + 250}G 1` },
  ), { tron: true }),
  ve: veNhan(H, { yen: "M14.4324 19L16.6973 19C17.1 19 17.48 18.8187 17.7333 18.5052L23 12L17.7333 5.4948C17.48 5.1813 17.1 5 16.6973 5L6.3333 5C4.86 5 3.6667 6.1933 3.6667 7.6667L3.6667 8.2344", ho: (s) => den("dia", dia(Y(s)), 'stroke="#000" stroke-width="4"') }, (c, s) => khoet(netDen("tich", tich(Y(s))), mang("dia", dia(Y(s)), c), "t")),
};
