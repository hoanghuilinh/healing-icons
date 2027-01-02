import { nhan } from "../ky/grid-empty-obj-bottom-left.mjs";
import { coiXay } from "../ky/grid-layout.mjs";
// Cánh văng xa nhất đúng lúc cối quay nhanh nhất, ngả ngược chiều quay vì sức cản gió.
const xa = "7S -.25, 11L -.25, 21S 1.6, 25S 1.55, 36F -.25, 39L -.25, 47S .25, 55S 0";
export default {
  y: "Cối xay gió gặp gió lớn: bốn ô nép vào trục rồi quay vù, càng nhanh cánh càng văng xa và ngả ngược lại phía sau như chong chóng, hết gió thì bốn cánh sập về trục đánh cộp và lắc nhẹ",
  ...coiXay(950, { r: "9S -22, 35S 186, 44S 177, 54S 180" }, (h, v) => ({ tx: nhan(h, xa), ty: nhan(v, xa), r: "10L 0, 21S -26, 25L -26, 35S 0" })),
};
