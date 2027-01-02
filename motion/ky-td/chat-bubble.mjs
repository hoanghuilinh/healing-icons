import { spec } from "./_td.mjs";
import goc from "../ky/chat-bubble.mjs";
// Khung chia góc và cạnh như bản trong khung nên nét luôn dày đều. Mỗi mốc: [ms, đường cong, mép trên dời, mép phải dời].
const HET = [[130, "S", 1.3, 0.5], [290, "O", -4.8, -0.9], [395, "S", -4, -0.3], [570, "S", 0.9, 1.8], [720, "S", -0.3, -0.2], [850, "G", 0, 0]];
const m = (f) => HET.map(([t, e, y, x]) => `${t}${e} ${+f(y, x).toFixed(4)}`).join();
const len = (y) => y, ngang = (y, x) => x;
export default {
  y: "Bong bóng mím lại rồi há vọt lên cao hét một tiếng, sức hét đẩy cả bong bóng trượt giật ra ngoài mép phải, rồi ngậm miệng, đuôi bò về trước, thân rướn dài theo sau",
  spec: spec(940, {
    root: { o: "3 21.6667", tx: "170L 0, 385S 5.1, 425S 5, 625S -.2, 770G 0", r: "170L 0, 340S 3.5, 425S 2, 590S 0" },
    gtt: { o: "3 17.6667", ty: m(len) },
    gtp: { o: "3 17.6667", ty: m(len), tx: m(ngang) },
    gdp: { o: "3 17.6667", tx: m(ngang) },
    ct: { o: "5.6667 3.6667", ty: m(len), sx: m((y, x) => 1 + x / 12.6667) },
    cp: { o: "21 15", tx: m(ngang), sy: m((y) => 1 - y / 8.6667) },
    cd: { o: "8 17.6667", sx: m((y, x) => 1 + x / 10.3333) },
    cl: { o: "3 21.6667", sy: m((y) => 1 - y / 15.3333) },
    than: { o: "2 18.6667", sx: m((y, x) => 1 + x / 20), sy: m((y) => 1 - y / 16) },
    nen: { o: "3 17.6667", sx: m((y, x) => 1 + x / 18), sy: m((y) => 1 - y / 14) },
  }, { tron: true }),
  // Cạnh dưới của thân đi thẳng tới mép trái: thân há cao thì mảng vẫn chồng đủ lên đuôi, không hở sợi.
  ve: Object.fromEntries(Object.entries(goc.ve).map(([s, h]) => [s, h.replace("V17.7333H7.8V18.6667H18.3333", "V18.6667H18.3333")])),
};
