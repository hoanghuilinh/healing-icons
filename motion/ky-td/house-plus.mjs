import { spec, ghi } from "./_td.mjs";
import goc from "../ky/house-plus.mjs";
const DUR = 1060;
// Ba cú nhảy: [cất cánh, chạm đất, x đầu, x cuối, cao, nghiêng]. Trên không đi theo đường parabol, x chạy đều; nghiêng tỉ lệ với độ cao nên góc nhà không đâm xuống đất.
const NHAY = [[257, 405, 0, -2.7, 2.2, -7], [435, 600, -2.7, -5.5, 2.9, -9], [665, 870, -5.5, 0, 3.5, 8]];
const nha = (k) => ghi((t) => { let x = 0; for (const [a, b, x0, x1, h, r] of NHAY) { if (t < a) return k === 0 ? x : 0; const u = (t - a) / (b - a); if (u <= 1) return [x0 + (x1 - x0) * u, -4 * h * u * (1 - u), 4 * r * u * (1 - u)][k]; x = x1; } return k === 0 ? x : 0; }, DUR);
export default {
  y: "Dấu cộng lùi sang phải lấy đà rồi xoay một phần tư vòng hích vào vách trái, nhà bị đẩy nhảy lò cò hai bước sang trái ra hẳn ngoài khung, rồi bật một bước dài về chỗ và nhún xuống",
  spec: spec(DUR, {
    nha: { o: "12 22.6667", tx: nha(0), ty: nha(1), r: nha(2), sy: "250L 1, 300S 1.04, 385S 1, 417S .92, 450S 1.02, 590S 1, 632S .88, 690S 1.04, 860S 1, 905S .9, 975S 1.03, 1045S 1", sx: "392L 1, 417S 1.03, 450S 1, 592L 1, 632S 1.05, 690S .98, 860S 1, 905S 1.05, 975S .99, 1045S 1" },
    cong: { o: "12 13.6667", up: "nha", deu: 90, r: "110S -16, 130L -16, 262S 88, 350S 94, 480S 90", tx: "110S 1.1, 130L 1.1, 255F -2.2, 430S -1, 650S -1, 860S 1.1, 1000S 0" },
  }),
  ve: goc.ve,
};
