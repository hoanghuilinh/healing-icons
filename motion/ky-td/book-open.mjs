import { spec } from "./_td.mjs";
import goc from "../ky/book-open.mjs";
// Bìa oằn quanh gáy như bản trong khung: quay và xiên cùng một góc nên gáy luôn đứng thẳng, chỉ mép ngoài lên xuống. Dương là mép ngoài chúc xuống.
const BIA = [[150, "S", -11], [330, "O", 21], [400, "G", 18], [595, "S", -17], [700, "F", 6], [800, "O", -2], [920, "G", 0]];
const oan = (d) => BIA.map(([t, e, v]) => `${t}${e} ${v * d}`).join();
const canh = (d) => ({ o: "12 12", r: oan(d), k: oan(d), sx: "150S .95, 330O .9, 400G .91, 595S .92, 700F 1, 960L 1" });
export default {
  y: "Cuốn sách nhún xuống dang hai bìa lên như cánh, vỗ mạnh hai bìa xuống bay vọt lên khỏi khung, hai bìa vểnh lên lượn khi rơi, chạm đất thì đập xoè phẳng ra",
  spec: spec(960, {
    root: { o: "12 20", ty: "150S 1.5, 370O -6.1, 420G -5.9, 650F .8, 780O -.4, 920G 0" },
    phai: canh(1),
    trai: canh(-1),
  }),
  // Không có trang giấy lật nên bỏ hết phần chỉ hiện lúc động.
  ve: Object.fromEntries(Object.entries(goc.ve).map(([k, s]) => [k, s.replace(/<path [^>]*data-an=""[^>]*\/>/g, "")])),
};
