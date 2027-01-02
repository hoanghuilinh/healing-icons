import { nhunBat } from "../ky/menu-2.mjs";
const { do: d, ...moi } = nhunBat(1040, {
  y: "140S -2, 160L -2, 320F 5.9, 496L 5.9, 690S -9, 715L -9, 890S .5, 1000S 0",
  b: "80S -.7, 160S 0, 270S 1.4, 320L 1.2, 368L 3.1, 445O 5.5, 462L 5.5, 560S -3, 625S -2.6, 725S 0, 810S 1, 910S -.3, 1010S 0",
  a: "312L 0, 368L 3.1, 445O 5.5, 462L 5.5, 560S -3, 655S 1.6, 750S -.7, 850S 0",
}, 0.15);
export { d as doKhe };
export default { y: "Nhảy bạt: vạch trên nhún nhấc lên rồi rơi úp bụng xuống tấm bạt là vạch dưới, hai vạch cùng võng sâu gần chạm đáy khung, rồi bạt bật căng hất vạch trên bay vọt khỏi nóc khung, hai đầu còn rủ xuống, rồi nó hạ êm về chỗ", ...moi };
