import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { hinhTheo, vatTheo, veTheo } from "./follow-obj-down.mjs";
import { noi } from "./follow-obj-up.mjs";
import { gopTen } from "./merge-2.mjs";
// ===== Dùng chung cho move-obj-* (vật được đưa đi theo mũi; hình và các kênh: đầu file follow-obj-down.mjs) =====
//   DÙNG   const H = hinhDi([x, y]);  export default { y, ...omDi(DUR, H, { mui, duoi, lech, cup, nghieng }, { doc, ngang, r, sx, sy, cong }) }
//   Khe lúc nghỉ mép vật tới mép đuôi tên: hướng thẳng 2. Vật chạm đuôi tên (khe 0,4) khi doc - duoi = 1,6; vật đẩy tên thì cho hai dãy mốc cùng đường cong, cùng thời điểm kể từ lúc chạm.
//   Chỗ trống trong khung: hướng thẳng, tên tiến thêm được 1,8, tấm lùi được 1,8.
export const hinhDi = (huong) => hinhTheo(huong, true);
export const omDi = (dur, H, ten, vat) => {
  const [bp, ve] = gopTen(nhe(tenKeo(dur, H.ten, ten)), noi(veTheo(H, vat.cong ? { cong: [dur, vat.cong] } : {}), H.ten));
  return { spec: spec(dur, { ...bp, ...vatTheo(dur, H, vat) }, { tron: true }), ve };
};
// ===== move-obj-down: tấm ván là búa đóng cọc =====
export const H = hinhDi([0, 1]);
export default {
  y: "Đóng cọc: tấm ván được nhấc lên cao, mũi tên ngoi lên như cái cọc, rồi tấm ván nặng rơi sầm xuống đầu cọc, dộng mũi tên ngập xuống sâu, hai đầu ván rung khẽ, rồi ván nẩy bật lên chao nghiêng, cọc nhổm về",
  ...omDi(900, H, {
    mui: "180S -1.7, 262L -1.7, 345O 1.6, 440L 1.6, 660G -.3, 810G 0", duoi: "180S -1.2, 262L -1.2, 345O 4.3, 440L 4.3, 680G -.3, 830G 0", cup: "262L 0, 345O -7, 440L -7, 620G 0",
  }, { doc: "180S -1.7, 205L -1.7, 262F .4, 345O 5.9, 425L 5.9, 630G -.55, 800G 0", r: "425L 0, 540S -6, 680S 2.5, 800S 0", cong: "262L 0, 325O -.8, 350L -.8, 425S .3, 510S 0" }),
};
