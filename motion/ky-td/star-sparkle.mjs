import { spec } from "./_td.mjs";
import { mang, den } from "../ky/_dung.mjs";
import { saoTheo, veSao } from "../ky/star-lock.mjs";
import goc from "../ky/star-sparkle.mjs";
const DUR = 940, YEN = "M18.4396 12.502L21.6667 9.3561L14.9867 8.3867L12 2.3333L9.0133 8.3867L2.3333 9.3561L7.1667 14.068L6.0253 20.72L11.0411 18.0833";
const lay = (p) => new RegExp(`data-part="${p}"[^>]*? d="([^"]+)"`).exec(goc.ve.outline)[1], LON = lay("lon"), CHAM = lay("cham"), NHO = lay("nho");
// Hình đốm lớn viết bằng lệnh viết hoa, chỉ để đo khe.
const DO_LON = "M17.3333 15.3333L18.5267 17.4253L20.6667 18.6187L18.5267 19.812L17.3333 21.9L16.1387 19.812L14 18.6187L16.1387 17.4253Z".replace("Z", "L17.3333 15.3333");
const dom = (c) => mang("lon", LON, c) + mang("cham", CHAM, c) + mang("nho", NHO, c);
export default {
  y: "Ngôi sao vặn ngược co mình lấy đà rồi xoay tít một cánh, sức xoay bắn ba đốm sáng văng ra ba góc ngoài khung, mỗi đốm bùng to quay một phần tư vòng, rồi ngôi sao hút cả ba lao trở về, nuốt phập một cái và phồng lại",
  spec: spec(DUR, saoTheo(DUR, {
    sao: { r: "130S -14, 150L -14, 400S 80, 520S 70, 620S 72", s: "130S .93, 150L .93, 330S 1.05, 480S .97, 605S .94, 700O 1.07, 850S 1" },
    bp: {
      lon: { o: "17.3333 18.6187", deu: 90, r: "130S -16, 150L -16, 380S 98, 520S 90", s: "130S .85, 150L .85, 330O 1.2, 460S 1.1, 610S .92, 695O 1.08, 830S 1", tx: "150L 0, 350O 5.3, 440S 5.5, 610F 0", ty: "150L 0, 350O 4.4, 440S 4.6, 610F 0" },
      cham: { o: "19 4.3333", s: "130S .9, 150L .9, 330O 1.5, 460S 1.3, 630S 1", tx: "150L 0, 340O 5.6, 455S 5.9, 630F 0", ty: "150L 0, 340O -4.8, 455S -5.1, 630F 0" },
      nho: { o: "4.1667 3.7973", deu: 90, r: "130S -16, 150L -16, 380S 98, 520S 90", s: "130S .9, 150L .9, 330O 1.2, 470S 1.1, 650S .95, 725O 1.08, 850S 1", tx: "150L 0, 345O -4.2, 470S -4.5, 650F 0", ty: "150L 0, 345O -3.5, 470S -3.8, 650F 0" },
    },
    dau: [["lon", DO_LON]], nghi: [[18.4396, 12.502], [11.0411, 18.0833]], khe: 3,
  }), { tron: true }),
  ve: veSao({ yen: YEN, ho: (st) => den("lon", LON, `stroke="#000" stroke-width="${/fill/.test(st) ? 4 : 3.6}" stroke-linejoin="round"`) }, dom),
};
