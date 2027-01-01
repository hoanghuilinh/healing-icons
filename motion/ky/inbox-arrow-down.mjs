import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { nguoc } from "./archive-bookmark.mjs";
// ===== Khay hộp thư hở nắp, dùng chung cho inbox-arrow-*, inbox-stack: thân "khay", miệng võng "mieng", hai vách nghiêng "vt", "vp" xoay quanh chân ở mép khay =====
const VT = "M8 3.6667H7.8173C6.72 3.6667 5.736 4.3387 5.3347 5.3587L2.5173 12.5307C2.396 12.8413 2.3333 13.172 2.3333 13.5053", VP = "M16 3.6667H16.1827C17.2787 3.6667 18.264 4.3373 18.6653 5.3587L21.4827 12.5307C21.6053 12.8413 21.6667 13.172 21.6667 13.5053";
const KHAY = "M8.3333 13H2.3827a2.6667 2.6667 0 0 0-.0493.5053v4.1613a2.6667 2.6667 0 0 0 2.6667 2.6667h14a2.6667 2.6667 0 0 0 2.6667-2.6667v-4.1613a2.6667 2.6667 0 0 0-.0493-.5053H15.6667", NEN = "M2.3333 13h19.3333v4.6667a2.6667 2.6667 0 0 1-2.6667 2.6667H5a2.6667 2.6667 0 0 1-2.6667-2.6667z", MIENG = "M8.3333 4v10.3333a1.3333 1.3333 0 0 0 1.3333 1.3333h4.6667a1.3333 1.3333 0 0 0 1.3333-1.3333V4";
const KHOI = "M2.3827 12H21.6173a1 1 0 0 1 .9813.8107a3.7333 3.7333 0 0 1 .068.6947v4.1613A3.6667 3.6667 0 0 1 19 21.3333H5A3.6667 3.6667 0 0 1 1.3333 17.6667v-4.1613a3.7333 3.7333 0 0 1 .068-.6947a1 1 0 0 1 .9813-.8107Z", KHOID = "M1.3333 13.3333H22.6667v4.3333A3.6667 3.6667 0 0 1 19 21.3333H5A3.6667 3.6667 0 0 1 1.3333 17.6667Z";
// Tấm lưng của Fill Duo là hai nửa chồng nhau ở giữa, mỗi nửa xiên theo vách của mình.
const LT = "M4.4039 4.9916C4.9557 3.5875 6.3104 2.6653 7.8173 2.6653H14V18.8H4V15.6H2.2L1.331 13.7V13.3333C1.331 13.033 1.4782 12.4377 1.5869 12.1628Z", LP = "M19.5945 4.9912C19.0431 3.5896 17.6904 2.6653 16.1813 2.6653H10V18.8H20V15.6H21.8L22.6667 13.7V13.3333C22.6667 13.0337 22.5196 12.4385 22.412 12.1637Z";
// Lòng miệng: hai môi bo tròn đi theo khay, lòng là lỗ riêng nên võng xuống hay bật lên đều không gãy môi.
const lo = (y, x, day) => den("khay", `M${x - 1} ${y}a1 1 0 0 1 1 1v.2H${24 - x}v-.2a1 1 0 0 1 1-1V${y - 1}H${x - 1}Z`) + den("mieng", `M${x} ${y - 1.6}V${day - 0.3333}a.3333.3333 0 0 0 .3333.3333H${23.6667 - x}a.3333.3333 0 0 0 .3333-.3333V${y - 1.6}Z`);
/** Bốn style; dau(màu, style): vật vẽ trên cùng, sau(màu, style): vật nằm sau khay. */
export const veHop = (dau, sau = () => "") => {
  const than = khoet(den("khay", "M-26.6667-26.6667h77.3333V12.8h-77.3333z"), net("mieng", MIENG), "m") + net("vt", VT) + net("vp", VP) + net("khay", KHAY);
  return {
    outline: sau(2, "outline") + than + dau(2, "outline"),
    "outline-duo": khoet(den("mieng", MIENG + "z"), mang("khay", NEN, 2, 'opacity=".3"'), "n") + sau(1, "outline-duo") + than + dau(1, "outline-duo"),
    fill: sau(2, "fill") + net("vt", VT) + net("vp", VP) + khoet(lo(12, 9.3333, 14.6667), mang("khay", KHOI), "k") + dau(2, "fill"),
    "fill-duo": mo(0.4, mang("lt", LT, 2), mang("lp", LP, 2)) + sau(1, "fill-duo") + khoet(lo(13.3333, 8.6667, 16), mang("khay", KHOID), "k") + dau(1, "fill-duo"),
  };
};
/** Khay phản ứng: khay { ty, ... }; mieng: miệng võng (dương là xuống); vach: hai vách chụm vào nhau mấy độ (âm là xoè ra). */
export const khayHop = ({ khay, mieng, vach }) => ({
  khay: { o: "12 21.3333", ...khay }, mieng: { o: "12 14.6667", up: "khay", ty: mieng },
  vt: { o: "2.3827 13.2", up: "khay", r: vach }, vp: { o: "21.6173 13.2", up: "khay", r: nguoc(vach) }, lt: { o: "2.3827 13.6", up: "khay", k: nguoc(vach) }, lp: { o: "21.6173 13.6", up: "khay", k: vach },
});
const TEN = "M12 11V3.6667M15.3333 7.6667L12 11L8.6667 7.6667", TEND = "M12 11.6667V5M15.3333 8.3333L12 11.6667L8.6667 8.3333";
export default {
  y: "Mũi tên co mình nhấc lên, hai vách khay xoè ra đón, rồi mũi tên rơi tọt vào khay làm miệng khay võng sâu như tấm lưới, kéo hai vách chụm vào; miệng khay bật lên hất nhẹ mũi tên về chỗ",
  spec: spec(900, {
    ten: { o: "12 11", ty: "180O -1.95, 220L -1.95, 345F 1.1, 430O 3, 465L 3, 600O -1, 740G .2, 850G 0", sy: "180O .82, 225L .82, 345F 1.04, 430O .94, 465L .94, 600O 1.03, 740G 1" },
    ...khayHop({
      khay: { ty: "180O -.6, 220L -.6, 345F .1, 415O 1.4, 465L 1.4, 600O -.5, 740G 0" }, mieng: "335L 0, 430O 1.5, 465L 1.6, 580O -1.2, 710G .3, 830G 0",
      vach: "180O -4, 335L -4, 440O 7, 470L 7, 610O -2.5, 750G 0",
    }),
  }, { tron: true }),
  ve: veHop((c, s) => net("ten", s === "fill-duo" ? TEND : TEN, c)),
};
