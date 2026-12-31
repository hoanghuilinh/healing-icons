import { spec } from "./_td.mjs";
import goc from "../ky/archive-content-2.mjs";
export default {
  y: "Tờ giấy bị ấn lún làm khay bẹp như lò xo, rồi bung vọt lên cao nghiêng hẳn một bên; khay nhảy rời mặt đất ngả ngược chiều, đớp lấy tờ giấy giữa không trung rồi cả hai rơi xuống bẹp một cái",
  spec: spec(1040, {
    khay: { o: "12 21.3333", ty: "170O .8, 210L .8, 330O 0, 500S -3.6, 545L -3.6, 690F 0", r: "330L 0, 480S -3, 560G -1.3, 690F 0", sy: "170O .8, 210L .8, 340O 1.06, 500G 1, 690L 1, 755O .81, 870G 1.03, 970G 1", sx: "170O 1.04, 210L 1.04, 340O .98, 500G 1, 690L 1, 755O 1.05, 870G .99, 970G 1" },
    mieng: { o: "12 15", up: "khay", ty: "170O .9, 210L .9, 330O -1, 440L -1, 570G 1.1, 700G 0, 765O .8, 890G 0" },
    giay: { o: "12 13", ty: "170O 3.8, 210L 3.8, 390O -4.9, 420L -4.9, 545F -3.7, 690F 0, 755O 1.3, 870G -.3, 970G 0", r: "210L 0, 390O 8, 420L 8, 550F -3, 690F 0", tx: "210L 0, 365O .56, 435S -.03, 490S -.26, 560G -.22, 690F 0", sx: "170O 1.04, 210L 1.04, 320O .985, 460L .985, 550F 1, 690L 1, 755O 1.05, 870G .99, 970G 1" },
    dong: { o: "12 8.3333", up: "giay", ty: "170O -.8, 210L -.8, 320O 2.2, 500G -.9, 640G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
