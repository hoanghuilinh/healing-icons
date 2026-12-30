import { spec, net, mang, den, AN } from "./_dung.mjs";
import { nhaKhuyet } from "./house-link.mjs";
const MAY = "M14.5 11.75C13.2297 11.75 12.1711 12.616 11.8553 13.7864C11.7405 13.7627 11.6217 13.75 11.5 13.75C10.5335 13.75 9.75 14.5335 9.75 15.5C9.75 16.4665 10.5335 17.25 11.5 17.25H14.5C16.0188 17.25 17.25 16.0187 17.25 14.5C17.25 12.9813 16.0188 11.75 14.5 11.75Z", MAYT = "M11.3471 13.0046C11.9051 11.8246 13.099 11 14.5 11C16.433 11 18 12.5671 18 14.5C18 16.4329 16.433 18 14.5 18H11.5C10.1193 18 9 16.8807 9 15.5C9 14.1706 10.0376 13.0836 11.3471 13.0046Z";
const DUR = 900, DI = -2.4;
// Mây trôi tới đâu nét đáy nhà rút tới đó (d, đáy dài 5,2175 tính từ góc trái), vách phải dài xuống phần mây vừa bỏ trống (vach).
const DAY = "M2.75 14.25C2.75 15.354 3.645 16.25 4.75 16.25H6.8259";
const moc = (f) => [[2, "L", 0], [150, "O", 0.24], [185, "L", 0.24], [430, "S", 1], [500, "L", 1], [700, "G", -0.04], [810, "G", 0]].map(([t, e, u]) => `${t}${e} ${+f(u).toFixed(4)}`).join(", ");
const rut = moc((u) => Math.max(0, u) * 0.42), them = moc((u) => (1 - Math.max(0, u)) * 0.32).replace(/^/, "0L .32, ") + `, ${DUR}L .32`;
const goc = nhaKhuyet({
  // Bản tô vẽ cả ngôi nhà, một lỗ rộng 1,5 đi theo mây: lúc nghỉ đúng góc khuyết của hình gốc, lúc trôi thì nhà hiện ra sau mây.
  mep: [8.8047, 6.8259], ho: den("dau", MAYT, 'stroke="#000" stroke-width="3" stroke-linejoin="round"') + den("dau", "M14.5 14.5L16 9.73L28 13.5V25H14.5z"),
  nen: "V14.25C15.25 15.355 14.355 16.25 13.25 16.25", to: "V14.25C16 15.7692 14.7692 17 13.25 17",
}, (c, s) => (/fill/.test(s) ? mang("dau", MAYT, c) : (s === "outline" ? "" : mang("dau", MAY, 2, 'opacity=".3"')) + net("dau", MAY, c)));
const tach = (h) => h.replace("V14.25C2.75 15.354 3.645 16.25 4.75 16.25H6.8259", "V14.25") + net("day", DAY) + net("vach", "M15.25 6.8V9.75", 1, AN);
// Mây nâng cả nhà rời đất, chòng chành quanh giữa đáy như đang trôi, rồi hạ êm: khác cú hích một bên của các icon house-* khác.
const nha = { o: "9 17", ty: "245L 0, 450S -.72, 515L -.72, 705G 0", r: "245L 0, 450S -3.2, 600S 1.6, 705G 0", tx: "245L 0, 450S -.35, 515L -.35, 705G 0", sy: "703L 1, 750O .965, 835G 1" };
export default {
  y: "Mây bẹp xuống rồi trôi ngang ra trước nhà, luồn dưới góc nhà nâng cả nhà rời mặt đất chòng chành bềnh bồng, mây trôi về thì nhà từ từ đáp xuống êm",
  spec: spec(DUR, {
    dau: {
      o: "13.5 18", k: "150O -4, 185L -4, 430S 5, 500L 5, 700G -3, 830G 0", sx: "150O 1.03, 185L 1.03, 430S .98, 700G 1.01, 830G 1", sy: "150O .87, 185L .87, 430S 1.04, 700G .97, 830G 1",
      tx: `2L -.15, 150O -.64, 185L -.64, 430S ${DI}, 500L ${DI}, 700G -.5, 830G -.15, ${DUR - 1.4}L -.15, ${DUR - 0.7}L 0`, ty: `2L -.12, 185O -.2, 430S -1, 500L -1, 700G -.2, 830G -.15, ${DUR - 1.4}L -.15, ${DUR - 0.7}L 0`,
    },
    nha, day: { ...nha, d: rut }, vach: { ...nha, d: them, op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
  }, { tron: true }),
  ve: { ...goc, outline: tach(goc.outline), "outline-duo": tach(goc["outline-duo"]) },
};
