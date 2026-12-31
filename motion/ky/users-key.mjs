import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { haiNguoi, DAU5 } from "./users-bookmark.mjs";
// Mẫu dấu chìa khoá như user-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M15 ${19 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M17.6667 19H23", RANG = "M21 19V21";
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
// Nét vai của hai bản Outline mang tên riêng: chỉ nét mới rụt lại nhường chỗ dấu, mảng vai ở bản tô giữ nguyên.
const net2 = (ve) => ({ ...ve, ...Object.fromEntries(["outline", "outline-duo"].map((s) => [s, ve[s].replaceAll('"vai"', '"vain"')])) });
const DUR = 900, T = 330, VAN = "300L 1, 410S .6, 445L .6, 570S 1", van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, vai người trước bị vặn xoắn theo còn đầu ngoái ngược lại, đầu người sau ngoái theo trễ hơn rồi cả hai bật về thẳng",
  spec: spec(DUR, {
    // Mũi chìa chạm 24: lúc động giữ lùi vào 0,1 đến ms cuối.
    chia: { o: "15 19", tx: "2L -.1333, 160O -1.9333, 195L -1.9333, 300F -.1333, 455L -.1333, 600G -.16, 898L -.16, 899L 0", ty: "160O -.4, 195L -.4, 300F -.2667, 455L -.2667, 600G 0", r: "160O 9, 195L 9, 300F 2.5, 455L 2.5, 600G -3.5, 750G 0" },
    vong: { o: "15 19", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "15 19", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "21 19", up: "chia", d: van((c) => (1 - c) * 1.5) },
    truoc: { o: "9.3333 21.3333", tx: `${T}L 0, 435O -.6, 475L -.6, 635G .1067, 785G 0` },
    // Chìa lùi sát đầu nét vai thì nét rụt lại một chút, khe giữ trên 0,6.
    vai: { o: "9.3333 21.3333", up: "truoc", k: `${T}L 0, 435O 10, 475L 10, 635G -2, 785G 0` },
    vain: { o: "9.3333 21.3333", up: "truoc", k: `${T}L 0, 435O 10, 475L 10, 635G -2, 785G 0`, d: "100O .115, 200L .115, 300G 0" },
    dau1: { o: "9.3333 6.3333", up: "truoc", tx: `${T}L 0, 435O 1.2, 475L 1.2, 645G -.3333, 800G 0`, ty: `${T}L 0, 435O .4, 475L .4, 645G -.0667, 800G 0` },
    dau2: { o: "16 6.3333", tx: `${T + 50}L 0, 500O 1, 530L 1, 700G -.1333, 850G 0`, ty: `${T + 50}L 0, 500O .6, 530L .6, 700G -.0667, 850G 0` },
  }, { tron: true }),
  ve: net2(haiNguoi({
    dau: DAU5,
    vai: "M11.8796 13.1452C11.0853 12.8464 10.2324 12.6673 9.3333 12.6673C6.4733 12.6673 4 14.306 2.792 16.694C2.2587 17.7487 2.8293 19.0364 3.9467 19.4245C5.1305 19.8356 6.6732 20.1967 8.4641 20.2937",
    nen2: "M16 9.3334C17.6569 9.3334 19 7.9902 19 6.3334C19 4.6765 17.6569 3.3334 16 3.3334C15.8044 3.3334 14.5461 3.3136 14.77 3.7918C15.1315 4.5635 15.3333 5.4249 15.3333 6.3334C15.3333 7.2398 15.1323 8.0994 14.7724 8.8698C14.5783 9.2855 15.8331 9.3334 16 9.3334Z",
    khe: den("vai", tron(5.4667) + "M14.6667 12V25.3333H26.6667V12z") + den("chia", tron(5.6667)) + netDen("chia", THAN, 6),
    // Hình gốc Outline Duo vẽ nét đầu người trước hai lần.
    phu: (c, s) => (s === "outline-duo" ? net("dau1", DAU5) : "") + chia(c),
  })),
};
