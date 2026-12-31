import { spec, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { giua, chuan } from "./suitcase-alert.mjs";
import { DIA, TRON } from "./suitcase-check.mjs";
const DUR = 1040, T = 500;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét. Kim phút quét gần đều (vào ra 16%) để kịp về đích ở nửa lượt mà không khung nào quay quá 20 độ.
const [T0, N, H] = [105, 20, 0.16], deu = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - ((1 - u) * (1 - u)) / (2 * H) : u - H / 2) / (1 - H);
const quet = Array.from({ length: N }, (_, i) => `${Math.round(T0 + ((T + 15 - T0) * (i + 1)) / N)}L ${(-18 + 384 * deu((i + 1) / N)).toFixed(1)}`).join(", ");
// Dấu chạm mép 24: giữ lùi vào 0,12.
const DAU = { o: "18.6667 17.3333", s: `105O .9, 290G .96, ${T}L .96, ${T + 80}O .92, ${T + 155}L .92, ${T + 290}G 1`, tx: `2L -.16, 105O -.16, 290G -.4, ${T}L -.4, ${T + 150}G -.16, 940L -.16, 1038.6G -.1333, 1039.3L 0`, ty: `105O .2667, 290G 0, ${T}L 0, ${T + 85}O 1, ${T + 155}L 1, ${T + 280}G -.1333, ${T + 380}G 0` };
// Kim quét thì vali ngồi thụp dần xuống, ngả ra sau lấy đà; đến giờ thì chồm lên góc đáy phải, đáy trái nhấc khỏi nền, rồi rơi phịch xuống.
const THAN_VALI = { o: "16 21.3333", r: `70L 0, ${T - 60}S -3, ${T + 10}L -3, ${T + 145}O 5, ${T + 160}L 5, ${T + 270}F -.5, ${T + 375}G 0` };
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, vali thụp dần xuống chờ, đúng lúc điểm giờ thì mặt đồng hồ giật, vali chồm lên góc phải như đòi đi rồi thả phịch đáy xuống, quai sụp vào rồi bật ra",
  spec: spec(DUR, {
    dau: DAU, ho1: giua(DUR, [18.6667, 17.3333], THAN_VALI, DAU, 0.5),
    phut: { o: "18.6667 17.3333", up: "dau", r: `${T0}O -18, ${quet}, ${T + 200}G 360` },
    gio: { o: "18.6667 17.3333", up: "dau", r: `${T0}G -35, ${T + 15}S 4, ${T + 200}G 0` },
    than: THAN_VALI,
    quai: { o: "12 6.6667", up: "than", k: `${T + 10}L 0, ${T + 100}O 7, ${T + 235}G -3, ${T + 345}G 0`, ty: `100L 0, ${T - 60}S .7333, ${T + 10}L .7333, ${T + 120}G 0, ${T + 264}L 0, ${T + 320}O 1, ${T + 410}G 0` },
  }, { tron: true }),
  ve: chuan(vali({ ...TRON, mep: [9.5677, 10.8547] }, (c) => khoet(netDen("gio", "M18.6667 17.3333L20.8255 18.22") + netDen("phut", "M18.6667 17.3333V15"), mang("dau", DIA, c), "t"))),
};