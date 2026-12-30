import { spec, net, mang, khoet } from "./_dung.mjs";
const NUA = "M4 9a5 5 0 0 0 5 5V4a5 5 0 0 0-5 5", VONG = "M9.022 1.751 9 1.75A7.25 7.25 0 1 0 16.25 9l-.001-.021";
const DOM = "m17.487 3.038-1.894-.63-.631-1.895a.75.75 0 0 0-1.423 0l-.632 1.894-1.894.631a.75.75 0 0 0 0 1.424l1.894.63.632 1.895a.75.75 0 0 0 1.423 0l.63-1.894 1.895-.631a.75.75 0 0 0 0-1.424";
const NEN = "M14.25 9c-.97 0-1.828-.619-2.135-1.54l-.393-1.181-1.183-.394a2.25 2.25 0 0 1-1.54-2.135c0-.575.22-1.108.591-1.512.141-.154-.224-.488-.59-.488A7.25 7.25 0 1 0 16.25 9c0-.366-.362-.698-.536-.547-.397.344-.91.547-1.464.547";
const VONGT = "M9 17c-4.411 0-8-3.589-8-8s3.589-8 8-8a.76.76 0 0 1 .76.75c0 .432-.393.788-.8.749C5.416 2.5 2.5 5.416 2.5 9s2.916 6.5 6.5 6.5 6.5-2.916 6.5-6.5c0-.414.335-.76.749-.76a.74.74 0 0 1 .75.739c0 4.432-3.588 8.021-8 8.021", DIA = "M16.384 7.462a2.248 2.248 0 0 1-4.269-.002l-.393-1.181-1.183-.394a2.25 2.25 0 0 1-.004-4.269l.803-.267a8 8 0 1 0 5.313 5.313z";
const khe = `<path data-part="khe" fill="#000" stroke="#000" stroke-width="2.4" stroke-linejoin="round" d="${DOM}"/>`;
const VE = { r: "180O -18, 575G -18, 760S 93, 870G 90", tx: "180O 1.1, 575G 1.1, 635S -.15, 712G -.12, 780G -.1, 894L -.1, 899L 0", ty: "180O -1.1, 575G -1.1, 635S .15, 712G .12, 780G .1, 894L .1, 899L 0" };
export default {
  y: "Nửa tối quét nửa vòng sang phải, khựng lại như công tắc vừa gạt, rồi lật tiếp cho đủ trọn vòng, chạm chỗ cũ thì vòng ngoài giật nhẹ, đốm sáng đang thu nhỏ bùng lên xoay một phần tư vòng",
  spec: spec(900, {
    vong: { o: "9 9", tx: "600L 0, 675O -.55, 800G .1, 880G 0" },
    nua: { o: "9 9", up: "vong", r: "110O -12, 355S 180, 385L 180, 615S 364, 740G 360" },
    // Lúc nhỏ thì đốm nép vào góc khung, chừa đường cho nửa tối quét qua. Đốm to nhất lúc đang chéo góc; chạm mép trên và mép phải nên giữ lùi vào 0,1 tới sát lúc hết.
    dom: { o: "14.25 3.75", deu: 90, s: "180O .5, 575G .5, 668S 1.1, 712G .96, 780G .95, 870G 1", ...VE },
    // Khe quanh đốm ở hai bản Duo: nền gốc đã khoét sẵn, lỗ này (hẹp hơn) chỉ giữ khe khi đốm xoay chéo.
    khe: { o: "14.25 3.75", deu: 90, s: "180O .72, 575G .72, 668S 1.1, 712G .96, 780G .95, 870G 1", ...VE },
  }, { tron: true }),
  ve: {
    outline: mang("nua", NUA) + net("vong", VONG) + mang("dom", DOM, 2),
    "outline-duo": khoet(khe, mang("vong", NEN, 2, 'opacity=".3"')) + mang("nua", NUA) + net("vong", VONG) + mang("dom", DOM),
    fill: mang("nua", NUA) + mang("vong", VONGT) + mang("dom", DOM, 2),
    "fill-duo": khoet(khe, mang("vong", DIA, 2, 'opacity=".4"')) + mang("dom", DOM) + mang("nua", NUA),
  },
};
