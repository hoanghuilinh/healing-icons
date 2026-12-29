import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { haiNguoi, DAU5 } from "./users-bookmark.mjs";
// Mẫu dấu chìa khoá như user-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M11.25 ${14.25 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M13.25 14.25H17.25", RANG = "M15.75 14.25V15.75";
const chia = (c) => khoet(den("ruot", tron(1.25)), mang("vong", tron(2.75), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
// Nét vai của hai bản Outline mang tên riêng: chỉ nét mới rụt lại nhường chỗ dấu, mảng vai ở bản tô giữ nguyên.
const net2 = (ve) => ({ ...ve, ...Object.fromEntries(["outline", "outline-duo"].map((s) => [s, ve[s].replaceAll('"vai"', '"vain"')])) });
const DUR = 900, T = 330, VAN = "300L 1, 410S .6, 445L .6, 570S 1", van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, vai người trước bị vặn xoắn theo còn đầu ngoái ngược lại, đầu người sau ngoái theo trễ hơn rồi cả hai bật về thẳng",
  spec: spec(DUR, {
    // Mũi chìa chạm 18: lúc động giữ lùi vào 0,1 đến ms cuối.
    chia: { o: "11.25 14.25", tx: "2L -.1, 160O -1.45, 195L -1.45, 300F -.1, 455L -.1, 600G -.12, 898L -.12, 899L 0", ty: "160O -.3, 195L -.3, 300F -.2, 455L -.2, 600G 0", r: "160O 9, 195L 9, 300F 2.5, 455L 2.5, 600G -3.5, 750G 0" },
    vong: { o: "11.25 14.25", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "11.25 14.25", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "15.75 14.25", up: "chia", d: van((c) => (1 - c) * 1.5) },
    truoc: { o: "7 16", tx: `${T}L 0, 435O -.45, 475L -.45, 635G .08, 785G 0` },
    // Chìa lùi sát đầu nét vai thì nét rụt lại một chút, khe giữ trên 0,6.
    vai: { o: "7 16", up: "truoc", k: `${T}L 0, 435O 10, 475L 10, 635G -2, 785G 0` },
    vain: { o: "7 16", up: "truoc", k: `${T}L 0, 435O 10, 475L 10, 635G -2, 785G 0`, d: "100O .115, 200L .115, 300G 0" },
    dau1: { o: "7 4.75", up: "truoc", tx: `${T}L 0, 435O .9, 475L .9, 645G -.25, 800G 0`, ty: `${T}L 0, 435O .3, 475L .3, 645G -.05, 800G 0` },
    dau2: { o: "12 4.75", tx: `${T + 50}L 0, 500O .75, 530L .75, 700G -.1, 850G 0`, ty: `${T + 50}L 0, 500O .45, 530L .45, 700G -.05, 850G 0` },
  }, { tron: true }),
  ve: net2(haiNguoi({
    dau: DAU5,
    vai: "M8.9097 9.8589C8.314 9.6348 7.6743 9.5005 7 9.5005C4.855 9.5005 3 10.7295 2.094 12.5205C1.694 13.3115 2.122 14.2773 2.96 14.5684C3.8479 14.8767 5.0049 15.1475 6.3481 15.2203",
    nen2: "M12 7.00003C13.2427 7.00003 14.25 5.99267 14.25 4.75003C14.25 3.50739 13.2427 2.50003 12 2.50003C11.8533 2.50003 10.9096 2.48522 11.0775 2.84386C11.3486 3.42266 11.5 4.06866 11.5 4.75003C11.5 5.42988 11.3492 6.07452 11.0793 6.65234C10.9337 6.96411 11.8748 7.00003 12 7.00003Z",
    khe: den("vai", tron(4.1) + "M11 9V19H20V9z") + den("chia", tron(4.25)) + netDen("chia", THAN, 4.5),
    // Hình gốc Outline Duo vẽ nét đầu người trước hai lần.
    phu: (c, s) => (s === "outline-duo" ? net("dau1", DAU5) : "") + chia(c),
  })),
};
