import { spec, net } from "./_dung.mjs";
import { veVach } from "./menu.mjs";
// ===== Vạch ngắn là cục kê đặt lệch bên trái, hai vạch dài là hai tấm ván gác trên nó =====
/** tren, giua: mốc hai tấm ván (tx, ty, r quanh đầu phải của cục kê); ke: mốc cục kê. */
export const vanKe = (dur, { tren, giua, ke }) => ({
  spec: spec(dur, { tren: { o: "11.5 5", ...tren }, giua: { o: "11.5 12", ...giua }, ke: { o: "7 19", ...ke } }),
  ve: veVach([(c) => net("tren", "M3 5H21", c), (c) => net("giua", "M3 12H21", c), (c) => net("ke", "M3 19H11", c)], [1], [1]),
});
export default {
  y: "Ván gác lệch trên cục kê: hai vạch dài nhấc nhẹ rồi rơi xuống, tấm giữa đập lên vạch ngắn, đầu phải không có gì đỡ nên chúi xuống, tấm trên chúi theo trượt sang phải, rồi đầu trái dập ngược xuống cục kê, bật cả hai tấm về chỗ",
  ...vanKe(880, {
    tren: { ty: "100S -.9, 275F 6.4, 420S 6.8, 455L 6.8, 575F 5.6, 715S -.9, 850S 0", r: "265L 0, 425S 14, 455L 14, 575F -3, 720S 1, 850S 0", tx: "265L 0, 440S 1, 575S -.4, 720S 0" },
    giua: { ty: "90S -.9, 230F 4.2, 568L 4, 695S -.8, 835S 0", r: "240L 0, 400S 17, 428L 17, 550F -3, 568L -3, 695S 1.2, 835S 0" },
    ke: { ty: "236L 0, 290O .4, 400S 0, 566L 0, 620O 1.3, 765S 0", r: "566L 0, 620O -6, 750S 1, 845S 0" },
  }),
};
