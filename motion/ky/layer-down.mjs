import { lopTen } from "./layer-back.mjs";
export const H = { a: 10.1673, ten: { chop: [12, 21.6667], canh: [[15.3333, 18.3333], [8.6667, 18.3333]], duoi: [12, 10.6667] } };
export default {
  y: "Mũi tên túm giữa tấm bạt giật mạnh xuống, lòng bạt trĩu sâu còn hai cánh bị gió giữ lại vểnh cao như chim sải cánh, rồi hai cánh quạt phập xuống theo kịp, tấm nằm thấp hơn một tầng rồi nổi về chỗ",
  ...lopTen(900, H, {
    a: { ty: "150S -1.7, 180L -1.7, 345S 2.9, 500L 2.9, 740S -.25, 850S 0", cong: "150S -1.3, 180L -1.3, 335S 2.5, 395L 2.5, 510S -1.4, 680S .4, 800S 0" },
    ten: { mui: "150S -1.5, 180L -1.5, 335S 1.15, 500L 1.15, 740S -.2, 850S 0", duoi: "150S -1.7, 180L -1.7, 345S 2.9, 500L 2.9, 740S -.25, 850S 0" },
  }),
};
