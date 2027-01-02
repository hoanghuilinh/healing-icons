import { nhan } from "../ky/grid-empty-obj-bottom-left.mjs";
import { coiXay } from "../ky/grid-layout.mjs";
// Cánh văng xa nhất đúng lúc cối quay nhanh nhất, ngả ngược chiều quay vì sức cản gió.
const xa = "7S -.15, 11L -.15, 21S 1, 25S .9, 36F -.15, 39L -.15, 47S .25, 55S 0";
export default {
  y: "Cối xay gió gặp gió lớn: bốn ô nép vào trục, rùn xuống rồi quay vù, cánh ngả ra sau và cả cối bốc lên khỏi trục như chong chóng tre, hết gió thì rơi phịch về chỗ, cánh sập đánh cộp và lắc nhẹ",
  ...coiXay(950, { r: "9S -22, 35S 186, 44S 177, 54S 180", ty: "9S 1, 11L 1, 23S -2.2, 27S -2, 37F .8, 46S -.1, 53S 0" }, (h, v) => ({ tx: nhan(h, xa), ty: nhan(v, xa), r: "10L 0, 21S -26, 25L -26, 35S 0" })),
};
