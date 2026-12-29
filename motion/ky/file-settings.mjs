import { spec, net, den } from "./_dung.mjs";
import { gap, netDen } from "./file.mjs";
import { ghep } from "./archive-bookmark.mjs";
import { trangCo } from "./file-refresh.mjs";
const RANG = "M13.75 10.5V11.5M16.0481 11.4519L15.341 12.159M17 13.75H16M16.0481 16.0481L15.341 15.341M13.75 17V16M11.4519 16.0481L12.159 15.341M10.5 13.75H11.5M11.4519 11.4519L12.159 12.159", VANH = "M13.75 15.75a2 2 0 1 0 0-4a2 2 0 1 0 0 4";
const dia = (part, r) => den(part, `M13.75 ${13.75 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`);
// Khoảng hở lúc nghỉ có múi quanh từng răng, nằm yên trên trang; lúc bánh quay thì thêm một đĩa trơn đi theo bánh, nên mép trang không rung theo răng.
const HO = dia("rang", 4.87) + dia("than", 4.5) + netDen("than", RANG, 4.5);
// Trọn một vòng như user-settings: tốc độ gần đều, mỗi khung quay dưới 15 độ (một phần ba bước răng) để răng không trông như rung tại chỗ.
const DUR = 960, [T0, T1, A, B, N, H] = [110, 625, -16, 366, 24, 0.15];
const toc = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - ((1 - u) * (1 - u)) / (2 * H) : u - H / 2) / (1 - H);
const quay = Array.from({ length: N }, (_, i) => { const u = (i + 1) / N; return `${Math.round(T0 + (T1 - T0) * u)}L ${(A + (B - A) * toc(u)).toFixed(1)}`; }).join(", ");
export default {
  y: "Bánh răng vặn ngược lấy đà rồi quay trọn một vòng, răng cọ vào trang làm trang giấy ngả dần ra, góc giấy gập hé lên, bánh khớp lại thì trang bật về",
  spec: spec(DUR, {
    rang: { o: "13.75 13.75", r: `${T0}O ${A}, ${quay}, 760G 360`, s: "110O .9, 150L .9, 380G 1.08, 560G 1.08, 700G .98, 820G 1", tx: "160L 0, 380G -.35, 560G -.35, 720G 0", ty: "160L 0, 380G -.35, 560G -.35, 720G 0" },
    than: { o: "9 17", r: "185L 0, 370O -4.6, 600L -5.7, 635L -5.7, 775G 1.2, 900G 0", tx: "185L 0, 370O -.3, 635L -.35, 775G 0" },
    ...gap(DUR, "200L 1, 390O .5, 600L .44, 635L .44, 780G 1.08, 900G 1"),
  }, { tron: true }),
  ve: ghep(trangCo({ mep: [7.9079, 8.46729], dai: [8.9827, 12, 8.9827], ho: HO, goc: "M10 13.75H8.25C8.25 14.42 8.545 15.257 9.006 15.737V17H11z" }), (c) => net("rang", RANG, c) + net("rang", VANH, c)),
};
