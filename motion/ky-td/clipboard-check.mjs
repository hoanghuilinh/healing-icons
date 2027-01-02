import { spec, doc, ghi } from "./_td.mjs";
import { net, khoet, den, AN } from "../ky/_dung.mjs";
import goc from "../ky/clipboard-check.mjs";
const DUR = 980;
// Nhánh dài của dấu tích kéo thêm 12 đơn vị theo đúng hướng cũ; d là phần ngọn chưa vẽ. Lúc nghỉ dùng nét gốc, chỉ đổi sang nét dài khi động.
const THEM = 12, L = Math.hypot(2.3334, 2.6666), M = Math.hypot(5, 6.6666), X = (15.6667 + (5 / M) * THEM).toFixed(4), Y = (9.6667 - (6.6666 / M) * THEM).toFixed(4);
const DAI = `M8.3333 13.6667L10.6667 16.3333L${X} ${Y}`, TONG = L + M + THEM;
const dai = doc("ty", "150S -2.6, 180L -2.6, 330G 11, 420S 12, 610S 0", DUR), TAT = 612;
const KHOI = "M7 2.6667C4.9744 2.6667 3.3333 4.3077 3.3333 6.3333V19C3.3333 21.0256 4.9744 22.6667 7 22.6667H17C19.0256 22.6667 20.6667 21.0256 20.6667 19V6.3333C20.6667 4.3077 19.0256 2.6667 17 2.6667H7Z";
const dau = { o: "10.6667 16.3333", up: "bang", r: "150S 9, 180L 9, 330S 5, 420S 4.5, 610S 0" };
const lo = (them) => `<path data-part="dai" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${DAI}" ${them}/>`;
export default {
  y: "Dấu tích co ngọn lấy đà rồi quất nhánh dài vọt qua góc trên phải ra ngoài khung, giật tấm bảng văng lên đu quanh cái kẹp, ngọn rút về thì bảng lắc nhỏ dần rồi treo thẳng",
  spec: spec(DUR, {
    bang: { o: "12 3.6667", r: "150S 3.5, 245S 3, 440O -13, 640S 7, 800S -2.5, 920S 0" },
    kep: { o: "12 3.6667", r: "245S 0, 440O -5, 640S 3, 800S -1, 920S 0", ty: "245L 0, 400O -1.1, 560S .3, 680S 0" },
    ho: { o: "12 3.6667", up: "kep", s: "0L 1" },
    tich: { ...dau, op: `0L 1, 1L 0, ${TAT}L 0, ${TAT + 1}L 1` },
    dai: { ...dau, d: ghi((t) => 1 - (L + M + dai(t)) / TONG, DUR), op: `0L 0, 1L 1, ${TAT}L 1, ${TAT + 1}L 0` },
  }, { tron: true }),
  ve: {
    outline: goc.ve.outline + net("dai", DAI, 2, AN),
    "outline-duo": goc.ve["outline-duo"] + net("dai", DAI, 1, AN),
    fill: goc.ve.fill.replace("</mask>", `${lo(AN)}</mask>`) + khoet(den("bang", KHOI), net("dai", DAI, 1, AN), "n"),
    "fill-duo": goc.ve["fill-duo"] + net("dai", DAI, 1, AN),
  },
};
