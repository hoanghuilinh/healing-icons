import { spec, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { giua, chuan } from "./suitcase-alert.mjs";
import { DIA, TRON } from "./suitcase-check.mjs";
const DUR = 1040, T = 500;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét. Kim phút quét gần đều (vào ra 16%) để kịp về đích ở nửa lượt mà không khung nào quay quá 20 độ.
const [T0, N, H] = [105, 20, 0.16], deu = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - ((1 - u) * (1 - u)) / (2 * H) : u - H / 2) / (1 - H);
const quet = Array.from({ length: N }, (_, i) => `${Math.round(T0 + ((T + 15 - T0) * (i + 1)) / N)}L ${(-18 + 384 * deu((i + 1) / N)).toFixed(1)}`).join(", ");
// Dấu chạm mép 18: giữ lùi vào 0,12.
const DAU = { o: "14 13", s: `105O .9, 290G .96, ${T}L .96, ${T + 80}O .92, ${T + 155}L .92, ${T + 290}G 1`, tx: `2L -.12, 105O -.12, 290G -.3, ${T}L -.3, ${T + 150}G -.12, 940L -.12, 1038.6G -.1, 1039.3L 0`, ty: `105O .2, 290G 0, ${T}L 0, ${T + 85}O .75, ${T + 155}L .75, ${T + 280}G -.1, ${T + 380}G 0` };
// Kim quét thì vali ngồi thụp dần xuống, ngả ra sau lấy đà; đến giờ thì chồm lên góc đáy phải, đáy trái nhấc khỏi nền, rồi rơi phịch xuống.
const THAN_VALI = { o: "12 16", r: `70L 0, ${T - 60}S -3, ${T + 10}L -3, ${T + 145}O 5, ${T + 160}L 5, ${T + 270}F -.5, ${T + 375}G 0` };
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, vali thụp dần xuống chờ, đúng lúc điểm giờ thì mặt đồng hồ giật, vali chồm lên góc phải như đòi đi rồi thả phịch đáy xuống, quai sụp vào rồi bật ra",
  spec: spec(DUR, {
    dau: DAU, ho1: giua(DUR, [14, 13], THAN_VALI, DAU, 0.5),
    phut: { o: "14 13", up: "dau", r: `${T0}O -18, ${quet}, ${T + 200}G 360` },
    gio: { o: "14 13", up: "dau", r: `${T0}G -35, ${T + 15}S 4, ${T + 200}G 0` },
    than: THAN_VALI,
    quai: { o: "9 5", up: "than", k: `${T + 10}L 0, ${T + 100}O 7, ${T + 235}G -3, ${T + 345}G 0`, ty: `100L 0, ${T - 60}S .55, ${T + 10}L .55, ${T + 120}G 0, ${T + 264}L 0, ${T + 320}O .75, ${T + 410}G 0` },
  }, { tron: true }),
  ve: chuan(vali({ ...TRON, mep: [7.17578, 8.14101] }, (c) => khoet(netDen("gio", "M14 13L15.6191 13.665") + netDen("phut", "M14 13V11.25"), mang("dau", DIA, c), "t"))),
};