import { spec, track, net, mang, mo, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { yenDong } from "./chats.mjs";
// Đầu cắm (đĩa tròn trên cần) và ổ cắm (vòng hở miệng). Lúc động vòng là hai hàm cùng bản lề ở chuôi trái.
const VONG = "M19.31 8a8.333 8.333 0 1 0 0 8";
const HAM1 = "M3.667 12A8.333 8.333 0 0 1 19.31 8", HAM2 = "M3.667 12A8.333 8.333 0 0 0 19.31 16", CHUOI = "M3.6667 12H1.6667";
const VONGF = "M19.7917 15.1231c-.4817-.2649-1.0924-.0879-1.3568.3959-1.2917 2.3528-3.7565 3.8144-6.4349 3.8144-4.0429 0-7.3333-3.2897-7.3333-7.3333s3.2904-7.3333 7.3333-7.3333c2.6784 0 5.1432 1.4616 6.4349 3.8144.2643.4837.8749.6621 1.3568.3959.4844-.2656.6615-.8737.3959-1.3581-1.6419-2.9928-4.7787-4.8523-8.1875-4.8523-4.8079 0-8.7771 3.6556-9.2779 8.3333h-1.0555c-.5521 0-1 .4479-1 1s.4479 1 1 1h1.0555c.5008 4.6777 4.47 8.3333 9.2779 8.3333 3.4088 0 6.5456-1.8593 8.1875-4.8523.2656-.4844.0885-1.0924-.3959-1.3581Z";
const LOI = "M12 7.6667a4.3333 4.3333 0 1 0 0 8.6667a4.3333 4.3333 0 1 0 0-8.6667Z", LOIF = "M12 6.6667a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667Z";
// Đầu tròn của cần nằm trong viền đĩa, đi theo đĩa.
const GOC = "M16.3333 12h.0013";
const PHANG = 'style="stroke-linecap:butt"';
const o = (yen, c = 1) => yen + net("ham1", HAM1, c, AN) + net("ham2", HAM2, c, AN) + net("chuoi", CHUOI, c, AN), oNet = net("yen", VONG) + net("yen", CHUOI);
// Cần dài ngắn theo đĩa: gốc ở đầu ngoài, đầu trong luôn nằm dưới viền đĩa.
const can = (c) => net("can", "M16.3333 12H22.3333", c, c === 2 ? "" : PHANG).replace('style="stroke:var(--hi-c2,currentColor)"', 'style="stroke:var(--hi-c2,currentColor);stroke-linecap:butt"') + net("mut", "M22.3333 12h.0013", c);
/** loi: dãy mốc dời ngang của đĩa; mut: của đầu ngoài cần; ha: góc há của mỗi hàm (độ); chuoi: chuôi trái dời ngang; root: cả icon. */
export const cam = (dur, { loi, mut = "0L 0", ha, chuoi, root }) => {
  const op = yenDong(dur), X = track("tx", loi, dur), Z = track("tx", mut, dur), ham = (k) => ({ o: "3.6667 12", r: ha.split(",").map((m) => { const [a, b] = m.trim().split(" "); return `${a} ${k * +b}`; }).join(", "), op: op.dong });
  return { ...(root ? { root } : {}), yen: { o: "12 12", op: op.yen }, ham1: ham(-1), ham2: ham(1), chuoi: { o: "3.6667 12", tx: chuoi, op: op.dong }, loi: { o: "12 12", tx: loi }, mut: { o: "22.3333 12", tx: mut }, can: khung(dur, "22.3333 12", undefined, (t) => ({ tx: tai(Z, t), sx: (6 + tai(Z, t) - tai(X, t)) / 6 })) };
};
const DUR = 860;
export default {
  y: "Đầu cắm rút ra, hai hàm ổ cắm há miệng đón, rồi đầu cắm lao thẳng vào lòng ổ, hai hàm khép ngoạm chặt, chuôi bên kia bật ra vì cú dộng rồi tất cả khớp lại",
  spec: spec(DUR, cam(DUR, {
    loi: "50L 0, 220S 3.3, 265L 3.3, 385F -.9, 430L -.9, 570G .3, 720G 0",
    mut: "50L 0, 220S .45, 265L .45, 385F -.5, 430L -.5, 570G .15, 720G 0",
    ha: "210S 11.5, 335L 11.5, 445F -2.5, 570G .8, 720G 0",
    chuoi: "385L 0, 445O -.5, 480L -.5, 620G 0",
  }), { tron: true }),
  ve: {
    outline: o(oNet) + net("loi", LOI + GOC, 2) + can(2),
    "outline-duo": mang("loi", LOI, 2, 'opacity=".3"') + o(oNet) + net("loi", LOI + GOC) + can(1),
    fill: o(mang("yen", VONGF)) + mang("loi", LOIF, 2) + can(2),
    "fill-duo": mo(0.4, o(mang("yen", VONGF, 2), 2)) + mang("loi", LOIF) + can(1),
  },
};
