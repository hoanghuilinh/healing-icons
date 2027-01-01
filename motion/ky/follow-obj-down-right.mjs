import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { hinhTheo, veTheo } from "./follow-obj-down.mjs";
export const H = hinhTheo([1, 1]);
/** Ô vuông lăn trên sàn y = 21,33: r là góc (độ), x là quãng trượt ngang, cao là quãng nhấc khỏi sàn; độ cao tâm tự tính để góc thấp nhất luôn chạm sàn. */
export const lan = (dur, { r, x, cao }) => {
  const R = doc("tx", r, dur), X = x ? doc("tx", x, dur) : () => 0, C = cao ? doc("tx", cao, dur) : () => 0;
  return khung(dur, H.vat.tam.join(" "), undefined, (t) => { const g = (R(t) * Math.PI) / 180; return { r: R(t), tx: X(t), ty: (1 - Math.abs(Math.cos(g)) - Math.abs(Math.sin(g))) * 2.3333 - C(t) }; });
};
export const choc = (dur, ten, vat) => spec(dur, { ...tenKeo(dur, H.ten, ten), vat: lan(dur, vat) }, { tron: true });
const DUR = 880;
export default {
  y: "Mũi tên lách sang bên rồi chọc vào mé trên ô vuông như chọc con xúc xắc, xúc xắc bật dựng đứng trên một góc, chênh vênh một nhịp rồi đổ nốt cho trọn một phần tư vòng, đập phẳng xuống sàn, mũi tên bị xóc nẩy lên",
  spec: choc(DUR, {
    mui: "150S -1.75, 185L -1.75, 280F 1.2, 340O 2.3, 420L 2.3, 548G -.3, 625O -1.3, 760G 0", duoi: "150S -.6, 190L -.6, 295F 1.25, 355O 2.4, 420L 2.4, 550G -.3, 630O -1.2, 765G 0", lech: "150S -1.5, 280L -1.8, 350O -2.6, 420L -2.6, 560G 0", nghieng: "150S 6, 270L 6, 350O -6, 420L -6, 570G 0",
  }, { r: "276L 0, 395O 47, 458S 43, 550F 90, 620O 83, 690F 90" }),
  ve: veTheo(H),
};
