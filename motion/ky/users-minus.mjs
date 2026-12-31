import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { haiNguoi } from "./users-bookmark.mjs";
// Như user-minus: lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày, đầu tròn và độ đậm không đổi.
const DAI = 11.3333, YEN = "M23 17H16.3333", DONG = `M23 17H${23 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
// [lúc, đường cong, đầu trái, đầu phải]. Dấu dài ra lọt vào khoảng hở giữa hai đầu nét vai.
const DUR = 860, T = 320, MOC = [[0, "L", 16.3333, 23], [160, "O", 18.6, 20.7333], [195, "G", 18.6, 20.7333], [T, "F", 14.5333, 22.8], [410, "O", 13.1333, 22.8], [460, "G", 13.1333, 22.8], [630, "G", 16.7333, 22.8], [760, "G", 16.3333, 22.84], [DUR - 2, "L", 16.3333, 22.84]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra, đẩy người trước trượt lùi, đầu bị bỏ lại rồi mới theo, đầu người sau dạt theo trễ hơn, dấu thu về thì cả hai nhích lại chỗ cũ",
  spec: spec(DUR, {
    tru: { o: "19.6667 17", tx: theo((a, b) => b - 23), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 3}L 1, ${DUR - 2}L 0` },
    yen: { o: "19.6667 17", op: `0L 1, 1L 0, ${DUR - 3}L 0, ${DUR - 2}L 1` },
    truoc: { o: "9.3333 21.3333", tx: `${T - 15}L 0, 430O -1.1733, 475L -1.1733, 640G .16, 780G 0`, r: `${T - 15}L 0, 430O -2, 475L -2, 640G .5, 780G 0` },
    vai: { o: "9.3333 21.3333", up: "truoc" },
    dau1: { o: "9.3333 6.3333", up: "truoc", tx: `${T - 15}L 0, 375O 1.0667, 500G -.4667, 530L -.4667, 680G .1333, 810G 0` },
    dau2: { o: "16 6.3333", tx: `${T + 75}L 0, 520O -1.4667, 545L -1.4667, 710G .2, 840G 0`, ty: `${T + 75}L 0, 520O .2, 545L .2, 710G 0` },
  }, { tron: true }),
  ve: haiNguoi({
    vai: "M13.6064 14.0885C12.4012 13.2107 10.9395 12.6673 9.3333 12.6673C6.4733 12.6673 4 14.306 2.792 16.694C2.2587 17.7487 2.8293 19.0364 3.9467 19.4245C5.3213 19.9021 7.1573 20.3353 9.3333 20.3353C10.9199 20.3353 12.2984 20.0991 13.4712 19.7884",
    nen2: "M16 9.3333C17.6569 9.3333 19 7.9902 19 6.3333C19 4.6765 17.6569 3.3333 16 3.3333C15.8617 3.3333 14.5741 3.3823 14.7473 3.7438C15.1229 4.5278 15.3333 5.406 15.3333 6.3333C15.3333 7.2566 15.1248 8.1312 14.7523 8.9125C14.6371 9.154 15.8861 9.3333 16 9.3333Z",
    khe: netDen("yen", YEN, 6) + netDen("tru", DONG, 6, AN),
    phu: tru,
  }),
};
