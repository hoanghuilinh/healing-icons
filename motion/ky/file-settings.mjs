import { spec, net, den } from "./_dung.mjs";
import { gap, netDen } from "./file.mjs";
import { ghep } from "./archive-bookmark.mjs";
import { trangCo } from "./file-refresh.mjs";
const RANG = "M18.3333 14V15.3333M21.3975 15.2692L20.4547 16.212M22.6667 18.3333H21.3333M21.3975 21.3975L20.4547 20.4547M18.3333 22.6667V21.3333M15.2692 21.3975L16.212 20.4547M14 18.3333H15.3333M15.2692 15.2692L16.212 16.212", VANH = "M18.3333 21a2.6666 2.6666 0 1 0 0-5.3333a2.6666 2.6666 0 1 0 0 5.3333";
const dia = (part, r) => den(part, `M18.3333 ${18.3333 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`);
// Khoảng hở lúc nghỉ có múi quanh từng răng, nằm yên trên trang; lúc bánh quay thì thêm một đĩa trơn đi theo bánh, nên mép trang không rung theo răng.
const HO = dia("rang", 6.4933) + dia("than", 6) + netDen("than", RANG, 6);
// Trọn một vòng như user-settings: tốc độ gần đều, mỗi khung quay dưới 15 độ (một phần ba bước răng) để răng không trông như rung tại chỗ.
const DUR = 960, [T0, T1, A, B, N, H] = [110, 625, -16, 366, 24, 0.15];
const toc = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - ((1 - u) * (1 - u)) / (2 * H) : u - H / 2) / (1 - H);
const quay = Array.from({ length: N }, (_, i) => { const u = (i + 1) / N; return `${Math.round(T0 + (T1 - T0) * u)}L ${(A + (B - A) * toc(u)).toFixed(1)}`; }).join(", ");
export default {
  y: "Bánh răng vặn ngược lấy đà rồi quay trọn một vòng, răng cọ vào trang làm trang giấy ngả dần ra, góc giấy gập hé lên, bánh khớp lại thì trang bật về",
  spec: spec(DUR, {
    rang: { o: "18.3333 18.3333", r: `${T0}O ${A}, ${quay}, 760G 360`, s: "110O .9, 150L .9, 380G 1.08, 560G 1.08, 700G .98, 820G 1", tx: "160L 0, 380G -.4667, 560G -.4667, 720G 0", ty: "160L 0, 380G -.4667, 560G -.4667, 720G 0" },
    than: { o: "12 22.6667", r: "185L 0, 370O -4.6, 600L -5.7, 635L -5.7, 775G 1.2, 900G 0", tx: "185L 0, 370O -.4, 635L -.4667, 775G 0" },
    ...gap(DUR, "200L 1, 390O .5, 600L .44, 635L .44, 780G 1.08, 900G 1"),
  }, { tron: true }),
  ve: ghep(trangCo({ mep: [10.5439, 11.2897], dai: [11.9769, 16, 11.9769], ho: HO, goc: "M13.3333 18.3333H11C11 19.2267 11.3933 20.3427 12.008 20.9827V22.6667H14.6667z" }), (c) => net("rang", RANG, c) + net("rang", VANH, c)),
};
