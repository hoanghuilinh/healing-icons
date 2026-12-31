import { spec, net, mang, den, AN } from "./_dung.mjs";
import { nhaKhuyet } from "./house-link.mjs";
const MAY = "M19.3333 15.6667C17.6396 15.6667 16.2281 16.8213 15.8071 18.3819C15.654 18.3503 15.4956 18.3333 15.3333 18.3333C14.0447 18.3333 13 19.378 13 20.6667C13 21.9553 14.0447 23 15.3333 23H19.3333C21.3584 23 23 21.3583 23 19.3333C23 17.3084 21.3584 15.6667 19.3333 15.6667Z", MAYT = "M15.1295 17.3395C15.8735 15.7661 17.4653 14.6667 19.3333 14.6667C21.9107 14.6667 24 16.7561 24 19.3333C24 21.9105 21.9107 24 19.3333 24H15.3333C13.4924 24 12 22.5076 12 20.6667C12 18.8941 13.3835 17.4448 15.1295 17.3395Z";
const DUR = 900, DI = -3.2;
// Mây trôi tới đâu nét đáy nhà rút tới đó (d, đáy dài 5,2175 tính từ góc trái), vách phải dài xuống phần mây vừa bỏ trống (vach).
const DAY = "M3.6667 19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H9.1012";
const moc = (f) => [[2, "L", 0], [150, "O", 0.24], [185, "L", 0.24], [430, "S", 1], [500, "L", 1], [700, "G", -0.04], [810, "G", 0]].map(([t, e, u]) => `${t}${e} ${+f(u).toFixed(4)}`).join(", ");
const rut = moc((u) => Math.max(0, u) * 0.42), them = moc((u) => (1 - Math.max(0, u)) * 0.32).replace(/^/, "0L .32, ") + `, ${DUR}L .32`;
const goc = nhaKhuyet({
  // Bản tô vẽ cả ngôi nhà, một lỗ rộng 1,5 đi theo mây: lúc nghỉ đúng góc khuyết của hình gốc, lúc trôi thì nhà hiện ra sau mây.
  mep: [11.7396, 9.1012], ho: den("dau", MAYT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"') + den("dau", "M19.3333 19.3333L21.3333 12.9733L37.3333 18V33.3333H19.3333z"),
  nen: "V19C20.3333 20.4733 19.14 21.6667 17.6667 21.6667", to: "V19C21.3333 21.0256 19.6923 22.6667 17.6667 22.6667",
}, (c, s) => (/fill/.test(s) ? mang("dau", MAYT, c) : (s === "outline" ? "" : mang("dau", MAY, 2, 'opacity=".3"')) + net("dau", MAY, c)));
const tach = (h) => h.replace("V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H9.1012", "V19") + net("day", DAY) + net("vach", "M20.3333 9.0667V13", 1, AN);
// Mây nâng cả nhà rời đất, chòng chành quanh giữa đáy như đang trôi, rồi hạ êm: khác cú hích một bên của các icon house-* khác.
const nha = { o: "12 22.6667", ty: "245L 0, 450S -.96, 515L -.96, 705G 0", r: "245L 0, 450S -3.2, 600S 1.6, 705G 0", tx: "245L 0, 450S -.4667, 515L -.4667, 705G 0", sy: "703L 1, 750O .965, 835G 1" };
export default {
  y: "Mây bẹp xuống rồi trôi ngang ra trước nhà, luồn dưới góc nhà nâng cả nhà rời mặt đất chòng chành bềnh bồng, mây trôi về thì nhà từ từ đáp xuống êm",
  spec: spec(DUR, {
    dau: {
      o: "18 24", k: "150O -4, 185L -4, 430S 5, 500L 5, 700G -3, 830G 0", sx: "150O 1.03, 185L 1.03, 430S .98, 700G 1.01, 830G 1", sy: "150O .87, 185L .87, 430S 1.04, 700G .97, 830G 1",
      tx: `2L -.2, 150O -.8533, 185L -.8533, 430S ${DI}, 500L ${DI}, 700G -.6667, 830G -.2, ${DUR - 1.4}L -.2, ${DUR - 0.7}L 0`, ty: `2L -.16, 185O -.2667, 430S -1.3333, 500L -1.3333, 700G -.2667, 830G -.2, ${DUR - 1.4}L -.2, ${DUR - 0.7}L 0`,
    },
    nha, day: { ...nha, d: rut }, vach: { ...nha, d: them, op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
  }, { tron: true }),
  ve: { ...goc, outline: tach(goc.outline), "outline-duo": tach(goc["outline-duo"]) },
};
