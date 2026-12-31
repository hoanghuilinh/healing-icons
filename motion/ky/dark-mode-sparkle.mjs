import { spec, net, mang, khoet } from "./_dung.mjs";
const NUA = "M5.3333 12a6.6667 6.6667 0 0 0 6.6667 6.6667V5.3333a6.6667 6.6667 0 0 0-6.6667 6.6667", VONG = "M12.0293 2.3347 12 2.3333A9.6667 9.6667 0 1 0 21.6667 12l-.0013-.028";
const DOM = "m23.316 4.0507-2.5253-.84-.8413-2.5267a1 1 0 0 0-1.8973 0l-.8427 2.5253-2.5253.8413a1 1 0 0 0 0 1.8987l2.5253.84.8427 2.5267a1 1 0 0 0 1.8973 0l.84-2.5253 2.5267-.8413a1 1 0 0 0 0-1.8987";
const NEN = "M19 12c-1.2933 0-2.4373-.8253-2.8467-2.0533l-.524-1.5747-1.5773-.5253a3 3 0 0 1-2.0533-2.8467c0-.7667.2933-1.4773.788-2.016.188-.2053-.2987-.6507-.7867-.6507A9.6667 9.6667 0 1 0 21.6667 12c0-.488-.4827-.9307-.7147-.7293-.5293.4587-1.2133.7293-1.952.7293";
const VONGT = "M12 22.6667c-5.8813 0-10.6667-4.7853-10.6667-10.6667s4.7853-10.6667 10.6667-10.6667a1.0133 1.0133 0 0 1 1.0133 1c0 .576-.524 1.0507-1.0667.9987C7.2213 3.3333 3.3333 7.2213 3.3333 12s3.888 8.6667 8.6667 8.6667 8.6667-3.888 8.6667-8.6667c0-.552.4467-1.0133.9987-1.0133a.9867.9867 0 0 1 1 .9853c0 5.9093-4.784 10.6947-10.6667 10.6947", DIA = "M21.8453 9.9493a2.9973 2.9973 0 0 1-5.692-.0027l-.524-1.5747-1.5773-.5253a3 3 0 0 1-.0053-5.692l1.0707-.356a10.6667 10.6667 0 1 0 7.084 7.084z";
const khe = `<path data-part="khe" fill="#000" stroke="#000" stroke-width="3.2" stroke-linejoin="round" d="${DOM}"/>`;
const VE = { r: "180O -18, 575G -18, 760S 93, 870G 90", tx: "180O 1.4667, 575G 1.4667, 635S -.2, 712G -.16, 780G -.1333, 894L -.1333, 899L 0", ty: "180O -1.4667, 575G -1.4667, 635S .2, 712G .16, 780G .1333, 894L .1333, 899L 0" };
export default {
  y: "Nửa tối quét nửa vòng sang phải, khựng lại như công tắc vừa gạt, rồi lật tiếp cho đủ trọn vòng, chạm chỗ cũ thì vòng ngoài giật nhẹ, đốm sáng đang thu nhỏ bùng lên xoay một phần tư vòng",
  spec: spec(900, {
    vong: { o: "12 12", tx: "600L 0, 675O -.7333, 800G .1333, 880G 0" },
    nua: { o: "12 12", up: "vong", r: "110O -12, 355S 180, 385L 180, 615S 364, 740G 360" },
    // Lúc nhỏ thì đốm nép vào góc khung, chừa đường cho nửa tối quét qua. Đốm to nhất lúc đang chéo góc; chạm mép trên và mép phải nên giữ lùi vào 0,1 tới sát lúc hết.
    dom: { o: "19 5", deu: 90, s: "180O .5, 575G .5, 668S 1.1, 712G .96, 780G .95, 870G 1", ...VE },
    // Khe quanh đốm ở hai bản Duo: nền gốc đã khoét sẵn, lỗ này (hẹp hơn) chỉ giữ khe khi đốm xoay chéo.
    khe: { o: "19 5", deu: 90, s: "180O .72, 575G .72, 668S 1.1, 712G .96, 780G .95, 870G 1", ...VE },
  }, { tron: true }),
  ve: {
    outline: mang("nua", NUA) + net("vong", VONG) + mang("dom", DOM, 2),
    "outline-duo": khoet(khe, mang("vong", NEN, 2, 'opacity=".3"')) + mang("nua", NUA) + net("vong", VONG) + mang("dom", DOM),
    fill: mang("nua", NUA) + mang("vong", VONGT) + mang("dom", DOM, 2),
    "fill-duo": khoet(khe, mang("vong", DIA, 2, 'opacity=".4"')) + mang("dom", DOM) + mang("nua", NUA),
  },
};
