import { spec, net, mang, khoet } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { DAU, DAUT, THAN, THANT, ngoai } from "./circle-user-check.mjs";
const VONG = "M13.322 2.4365C12.8887 2.3763 12.4501 2.334 12 2.334 6.6613 2.334 2.3333 6.6621 2.3333 12.0007 2.3333 17.3392 6.6613 21.6673 12 21.6673 17.3387 21.6673 21.6667 17.3392 21.6667 12.0007 21.6667 11.5237 21.6181 11.0599 21.5499 10.6025";
const DOM = "M23.452 3.1847 21.432 2.51 20.7587.49C20.54-.1633 19.4587-.1633 19.24.49L18.5667 2.51 16.5467 3.1847C16.22 3.2927 16 3.5993 16 3.9433 16 4.2873 16.22 4.594 16.5467 4.702L18.5667 5.3767 19.24 7.3967C19.3493 7.7233 19.656 7.9433 20 7.9433 20.344 7.9433 20.6493 7.7233 20.76 7.3967L21.4333 5.3767 23.4533 4.702C23.78 4.594 24 4.2873 24 3.9433 24 3.5993 23.7787 3.294 23.452 3.1847Z";
const NEN = "M15.0323 1.7712C14.0712 1.4867 13.0534 1.334 12 1.334 6.1091 1.334 1.3333 6.1097 1.3333 12.0007 1.3333 17.8916 6.1091 22.6673 12 22.6673 17.8909 22.6673 22.6667 17.8916 22.6667 12.0007 22.6667 10.9128 22.5039 9.863 22.2012 8.8743 21.6815 9.5342 20.8788 9.9433 20 9.9433 18.7984 9.9433 17.7264 9.1758 17.3435 8.0314L16.9853 6.9571 15.9149 6.5996C14.7653 6.2177 14 5.1422 14 3.9433 14 3.0871 14.3904 2.2938 15.0323 1.7712Z";
const DUR = 960;
/** Đốm chạy trên vòng: QUAY là góc chung của đốm và miệng hở, XA kéo đốm về đúng nét vòng (1 là chỗ nghỉ). */
export const chay = (dur, QUAY, XA) => {
  const q = doc("r", QUAY, dur), xa = doc("s", XA, dur), G = Math.atan2(-8.0567, 8), R = Math.hypot(8, 8.0567), g = (t) => G + (q(t) * Math.PI) / 180;
  return { r: QUAY, tx: ghi((t) => R * xa(t) * Math.cos(g(t)) - 8, dur), ty: ghi((t) => R * xa(t) * Math.sin(g(t)) + 8.0567, dur) };
};
// Chỉ chạy qua đỉnh đầu sang bên trái: miệng hở không bao giờ đi ngang thân người, nên chân người lúc nào cũng có vòng đỡ.
const nguoi = (m) => khoet(ngoai(9.6667), net("than", THAN, m), "a") + net("dau", DAU, m);
export default {
  y: "Đốm sáng thu nhỏ lướt theo nét vòng qua đỉnh đầu sang bên trái, kéo miệng hở của vòng đi theo, rồi vụt về góc cũ bùng to, người bên trong ngoảnh đầu nhìn theo đốm rồi ngước lên phía nó",
  spec: spec(DUR, {
    dom: { o: "20 3.9433", ...chay(DUR, "300G -125, 345L -125, 545S 0", "150O .83, 500L .83, 600O .925, 680L .925, 820G .98, 930G 1"), s: "150O .62, 500L .62, 625O 1.1, 670L 1.1, 820G .97, 930G 1" },
    vong: { o: "12 12", r: "300G -125, 345L -125, 545S 0, 645O 3, 685L 3, 840G 0", tx: "545L 0, 645O -.4, 685L -.4, 840G .0667, 940G 0", ty: "545L 0, 645O .4, 685L .4, 840G -.0667, 940G 0" },
    than: { o: "12 21", tx: "120L 0, 350G -.5333, 400L -.5333, 610S .4, 690L .4, 850G 0", ty: "545L 0, 660O -.8, 710L -.8, 860G .1333, 950G 0" },
    dau: { o: "12 10.3333", tx: "60L 0, 345G -1.6, 395L -1.6, 600S .8, 690L .8, 860G -.1333, 950G 0", ty: "60L 0, 200O -.8, 350G -.2667, 395L -.2667, 620S -1.2, 700L -1.2, 870G .1333, 960G 0" },
  }, { tron: true }),
  ve: {
    outline: nguoi(2) + net("vong", VONG) + mang("dom", DOM, 2),
    "outline-duo": khoet(ngoai(9.6667), mang("than", THAN, 2, 'opacity=".3"'), "n") + mang("dau", DAU, 2, 'opacity=".3"') + nguoi(1) + net("vong", VONG) + mang("dom", DOM),
    fill: khoet(ngoai(10.5333), mang("than", THANT, 2), "a") + mang("dau", DAUT, 2) + net("vong", VONG) + mang("dom", DOM, 2),
    "fill-duo": mang("vong", NEN, 2, 'opacity=".4"') + khoet(ngoai(10.6667), mang("than", "M3.7733 28L5.8667 20.0813C6.5707 17.352 9.048 15.3333 12 15.3333C14.952 15.3333 17.4293 17.352 18.1333 20.0813L20.2267 28Z"), "a") + mang("dau", DAUT) + mang("dom", DOM),
  },
};
