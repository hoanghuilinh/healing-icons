import { spec, net, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Dùng chung cho các pin-* có dấu nằm trong ghim (check, minus, plus). Phản ứng của ghim: hàm ghim() ở pin-clock.mjs với tam: 12, hoặc viết riêng như dưới đây.
const GIOT = "M12 21.6667C14.1111 21 20 16.3333 20 10.3333C20 5.9173 16.4183 2.3333 12 2.3333C7.5817 2.3333 4 5.9173 4 10.3333C4 16.3333 9.8889 21 12 21.6667Z";
const khoi = (y) => `M12 ${y}c-4.9707 0-9 4.0319-9 9c0 3.3287 1.6282 6.2199 3.4532 8.3221c.9186 1.0584 1.9076 1.9415 2.8133 2.6082c.8889 .6544 1.7547 1.1426 2.4324 1.3566c.196 .0619 .4062 .0619 .6022 0c.6777-.214 1.5436-.7022 2.4324-1.3566c.9057-.6667 1.8946-1.5498 2.8133-2.6082c1.8251-2.1022 3.4532-4.9934 3.4532-8.3221c0-4.9681-4.0292-9-9-9Z`;
/**
 * Bốn style của ghim liền (mũi ở x = 12), dấu nằm giữa ghim. Bộ phận: than; các bộ phận của dấu do dau() đặt tên, nhớ khai up: "than".
 * dau(ve, y): vẽ các nét của dấu bằng ve(bộ phận, đường nét), y là độ lệch dọc của style đó. cao: đỉnh khối Fill (2 ở pin-check, pin-minus; 1.3333 ở pin-plus).
 */
export const veGhimTrong = (dau, { cao = 2 } = {}) => ({
  outline: dau((p, d) => net(p, d, 2), 0) + net("than", GIOT),
  "outline-duo": mang("than", GIOT, 2, 'opacity=".3"') + dau((p, d) => net(p, d), 0) + net("than", GIOT),
  fill: khoet(dau((p, d) => netDen(p, d), cao - 1.3333), mang("than", khoi(cao)), "n"),
  "fill-duo": mang("than", khoi(1.3333), 2, 'opacity=".4"') + dau((p, d) => net(p, d), 0),
});
export default {
  y: "Nét tích rụt lại tì xuống làm cây ghim nhún người, rồi quất vọt lên hết cỡ kéo cây ghim nhảy khỏi mặt đất ngả theo, ghim cắm phập xuống, lắc quanh mũi nhọn rồi đứng yên",
  spec: spec(860, {
    than: { o: "12 22.6667", sy: "150O .89, 190L .89, 320O 1, 455L 1, 520O .9, 660G 1.02, 770G 1", sx: "150O 1.03, 190L 1.03, 320O 1, 455L 1, 520O 1.03, 660G 1", ty: "190L 0, 325O -1.1, 370L -1.1, 455F 0", r: "150O -4, 190L -4, 335O 9, 370L 9, 455F 2, 560G -5, 680G 1.8, 790G 0" },
    tich: { o: "10.808 13.3333", up: "than", d: "150S .5, 195L .5, 350S 0", s: "150O .92, 195L .92, 350O 1.15, 410L 1.15, 540G .96, 680G 1", ty: "150O 1.2, 195L 1.2, 350O .3, 455G .3, 540O .9, 690G 0", tx: "195L 0, 350O -.7, 455G -.5, 620G 0" },
  }),
  ve: veGhimTrong((ve, y) => ve("tich", `M8.6627 ${11.3333 + y}L10.808 ${13.3333 + y}L15.3373 ${7.3333 + y}`)),
};
