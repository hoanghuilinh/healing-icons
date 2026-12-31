import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { bieuDo, veChart } from "./square-chart-heart.mjs";
export const O = { x: 0.6667, tren: 12.3333, phai: 11.6667 };
const CONG = "M19.6667 1V7.6667M23 4.3333H16.3333", DUR = 880, T = 235;
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi bật to xoay một phần tư vòng, cột trái vọt lên cao bằng cột giữa rồi tới lượt cột phải, cả ô bị xô dạt sang trái và bổng mé trái lên, rồi tất cả hạ về chỗ",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: T, cao: [4, 0, 1.6], tre: [0, 45, 95], nhip: [[125, "O", 1], [215, "L", 1], [360, "G", -0.22], [470, "G", 0]],
      nghieng: 3.2, quanh: "15 18.3333", keo: [-0.9, -0.5], treK: 60, nhipK: [[130, "O", 1], [165, "L", 1], [320, "G", -0.25], [440, "G", 0]],
      rut: { tren: "170L 0, 320O .5, 460L .5, 640G 0", phai: "200L 0, 350O 1.2, 460L 1.2, 640G 0" },
    }),
    // Dấu cộng chạm mép trên và mép phải: lúc động giữ lùi vào 0,16.
    dau: { o: "19.6667 4.3333", deu: 90, r: "140O -30, 175L -30, 400S 98, 560G 88, 710G 90", s: "140O .88, 175L .88, 385O 1.1, 440L 1.1, 590G .96, 730G 1", tx: "2L -.16, 175L -.16, 350O -.65, 440L -.65, 590G -.16, 878.6L -.16, 879.3L 0", ty: "2L .16, 175L .16, 350O .65, 440L .65, 590G .16, 878.6L .16, 879.3L 0" },
  }, { tron: true }),
  // Khoảng hở 2 đi theo dấu, cộng góc khuyết giữ nguyên trên khung để lúc dấu nằm chéo góc ô không lấp vào.
  ve: veChart({ ...O, ho: netDen("dau", CONG, 6) + netDen("khung", CONG, 5.8667) }, (c) => net("dau", CONG, c)),
};
