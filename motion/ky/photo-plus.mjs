import { spec, net, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { lui, vePhoto } from "./photo-minus.mjs";
// Chị em của photo-minus, dùng chung tấm ảnh. Ở đây viền bên phải dừng cao hơn sườn núi nên không cần nối đầu viền với núi như image-plus.
const CONG = "M19 1.6667V8.3333M22.3333 5H15.6667";
// got: lúc ảnh lún, mép phải của nền chìa lên thành một mũi nhọn cạnh khoảng hở; miếng khoét này gọt nó xuống, lúc nghỉ nằm lọt trong góc vốn khuyết.
// Khoảng hở đi theo dấu, cộng góc ảnh vốn khuyết đi theo ảnh (nhỏ hơn chút để hai mép không chồng khít).
const HO = netDen("dau", CONG, 6) + netDen("khung", CONG, 5.8667) + den("got", "M20.2 1.5H26V7.9H20.2Z");
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật to, hích góc ảnh lún xuống, núi trồi lên, mặt trời nhảy theo cao hơn, rồi tất cả lắng về chỗ",
  spec: spec(860, {
    dau: { o: "19 5", deu: 90, r: "150O -26, 175L -26, 430S 97, 590G 87.5, 730G 90", s: "150O .84, 175L .84, 390G 1.09, 590G .97, 730G 1", tx: "175L 0, 410G -.4667, 590G -.1333, 730G 0", ty: "175L 0, 410G 0, 590G .0667, 730G 0" },
    khung: { o: "3.3333 20.6667", r: "285L 0, 445O 4, 475L 4, 650G -.8, 790G 0", tx: "285L 0, 445O -.8, 475L -.8, 650G .1333, 790G 0", ty: "285L 0, 445O .5333, 475L .5333, 650G 0" },
    ...lui([[285, "L", 0], [430, "O", 1.3333], [475, "L", 1.3333], [640, "G", 0]]),
    got: { o: "22 8", up: "khung", ty: "285L 0, 420O 2.8, 500L 2.8, 660G 0" },
    nui: { o: "12 20", up: "khung", ty: "300L 0, 470O -1.7333, 500L -1.7333, 680G .4, 810G 0" },
    troi: { o: "7.6667 9.6667", up: "khung", ty: "320L 0, 495O -2, 520L -2, 710G .4, 830G 0" },
  }, { tron: true }),
  ve: vePhoto(11.302, HO, (c) => net("dau", CONG, c)),
};
