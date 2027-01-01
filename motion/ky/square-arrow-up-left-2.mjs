import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { netDen } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { veTenKhung } from "./square-arrow-up.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Cả hình là một con rắn: khung là mình cuộn, thân mũi tên là cổ, mũi tên là đầu =====
// Đầu rụt thì cổ cong vồng lên (`co0`, `co1`... mỗi dáng một nét liền, dày 2); đầu mổ tới thì cổ thẳng, dùng lại thân chạy liên tục của `tenKeo`.
const T = { chop: [9, 9], canh: [[15, 9], [9, 15]], duoi: [16.9187, 16.9187] }, TD = { ...T, duoi: [17.6667, 17.6667] };
const MIENG = "M15.0907 21.3333c1.7813 0 2.6747-2.1547 1.4147-3.4147l-1.5-1.5 1.4147-1.4147 1.5 1.5c1.26 1.26 3.4147.368 3.4147-1.4147H36V36H15.0907Z";
const VIEN = "M16.9187 16.9187C18.1787 18.1787 17.2867 20.3333 15.504 20.3333H6.3333C4.86 20.3333 3.6667 19.14 3.6667 17.6667V6.3333C3.6667 4.86 4.86 3.6667 6.3333 3.6667H17.6667C19.14 3.6667 20.3333 4.86 20.3333 6.3333V15";
const s = (n) => `${+n.toFixed(2) + 0}`, C2 = Math.SQRT1_2;
/** Khối đặc bo góc, mép ngoài cách khung 24 x 24 là a, bo r. */
const o4 = (a, r) => `M${s(a + r)} ${s(a)}H${s(24 - a - r)}A${r} ${r} 0 0 1 ${s(24 - a)} ${s(a + r)}V${s(24 - a - r)}A${r} ${r} 0 0 1 ${s(24 - a - r)} ${s(24 - a)}H${s(a + r)}A${r} ${r} 0 0 1 ${s(a)} ${s(24 - a - r)}V${s(a + r)}A${r} ${r} 0 0 1 ${s(a + r)} ${s(a)}Z`;
/** Cổ rắn từ gốc P tới sau đầu một chút (đầu đã đi m), cong một vòng cung sang bên a; a = 0 thì không vẽ vì đã có thân thẳng. */
const co = (P) => ([m, a]) => {
  if (!a) return "M12 12";
  const dau = 9 - m * C2 + 0.25, l = (P - dau) / C2, q = (u, o) => `${s(P - (u * l - o) * C2)} ${s(P - (u * l + o) * C2)}`;
  return `M${q(0, 0)}C${q(0.34, a * 0.2)} ${q(0.68, a * 1.85)} ${q(1, 0)}`;
};
// Bản Fill Duo thân mũi tên dài hơn một chút nên có thân động riêng (`cand`).
const DUO = (x) => x.replace('data-part="can"', 'data-part="cand"');
/** uon: cổ cong sang hai bên bao nhiêu; root: cả mình rắn bị kéo theo; ten: mốc của đầu. */
export const mo_ = (dur, uon, root, ten) => {
  const U = doc("tx", uon, dur), M = doc("tx", ten.mui, dur), f = (t) => (Math.abs(U(t)) < 0.1 ? [0, 0] : [M(t), U(t)]), P = dangNe(dur, "co", f, [0.15, 0.18], { tranh: [ten.mui] });
  // Thân thẳng hiện đúng những lúc cổ không cong.
  const thang = P.bp.co0.op.split(", ").filter((x) => parseFloat(x) > 2 && parseFloat(x) < dur - 4), op = `0L 0, 1L 1, ${thang.join(", ")}, ${dur - 3}L 1, ${dur - 2}L 0`, k = tenKeo(dur, T, ten), kd = tenKeo(dur, TD, ten).can;
  const ve = (p, kieu, mau) => lopDang(P, co(p), kieu, mau);
  return {
    spec: spec(dur, { root: { o: "12 12", ...root }, ...P.bp, vien: { o: "12 12" }, than: { o: "12 12" }, ...nhe({ ...k, can: { ...k.can, op }, cand: { ...kd, op } }) }, { tron: true }),
    ve: {
      outline: net("vien", VIEN) + ve(16.9187, "net", 1) + veTenKhung(T),
      "outline-duo": mo(0.3, mang("than", o4(4, 2.56), 2)) + net("vien", VIEN) + ve(16.9187, "net", 1) + veTen(T, 1),
      fill: khoet(den("than", MIENG) + ve(16.9187, "net", "#000") + veTen(T, 1, (p, d, x) => netDen(p, d, 2, x)), mang("than", o4(2.6667, 3.6667))),
      "fill-duo": mo(0.4, mang("than", o4(2.6667, 3.6667), 2)) + ve(17.6667, "net", 1) + DUO(veTen(TD, 1)),
    },
  };
};
export default {
  y: "Như rắn hổ mang nằm khoanh: mình cuộn thành khung, đầu rụt lại cho cổ vồng cong lên, rình một nhịp, rồi cổ bật thẳng mổ phắt vào góc trên trái, chạm góc thì cả mình bị giật theo, đầu rút về cổ còn uốn nhẹ một cái rồi yên",
  ...mo_(960, "60L 0, 205S 1.15, 262L 1.3, 318S 0, 655L 0, 735S -.6, 850S 0", {
    tx: "332L 0, 455O -1.5, 540L -1.5, 690G .25, 820S 0", ty: "332L 0, 455O -1.7, 540L -1.7, 690G .35, 820S 0",
  }, {
    mui: "205S -1.35, 262L -1.5, 332F 2.6, 390O 3.2, 520L 3.1, 725G -.8, 860S 0", nghieng: "60L 0, 205S -20, 262L -22, 322S 0, 655L 0, 735S 6, 850S 0", cup: "205S -5, 262L -5, 328S 8, 420S -3, 560S 0",
  }),
};
