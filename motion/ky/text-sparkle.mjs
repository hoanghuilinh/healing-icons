import { spec, net, mang } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
// Chữ T là một chiếc cân: thân cắm ở chân, đòn ngang bập bênh trên đỉnh thân. Nét chỉ xoay nên luôn đủ dày và luôn dính nhau ở đỉnh.
const NHO = "M4.493,6.769l-.946-.315-.316-.947c-.102-.306-.609-.306-.711,0l-.316,.947-.946,.315c-.153,.051-.257,.194-.257,.356s.104,.305,.257,.356l.946,.315,.316,.947c.051,.153,.194,.256,.355,.256s.305-.104,.355-.256l.316-.947,.946-.315c.153-.051,.257-.194,.257-.356s-.104-.305-.257-.356Z", TO = "M16.658,9.99l-1.263-.421-.421-1.263c-.137-.408-.812-.408-.949,0l-.421,1.263-1.263,.421c-.204,.068-.342,.259-.342,.474s.138,.406,.342,.474l1.263,.421,.421,1.263c.068,.204,.26,.342,.475,.342s.406-.138,.475-.342l.421-1.263,1.263-.421c.204-.068,.342-.259,.342-.474s-.138-.406-.342-.474Z", CHAM = "M5.25 13a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const chu = net("than", "M9 2.75V15.25") + net("don", "M14.25 2.75H3.75"), dom = (c, them = "") => mang("nho", NHO, c, them) + mang("to", TO, c, them) + mang("cham", CHAM, c, them);
const DUR = 920, DO = 180 / Math.PI;
const DON = doc("160O -7, 200L -7, 380S 19, 420L 19, 590S -9, 720S 3.5, 850S 0", DUR), THAN = doc("160O 1.5, 200L 1.5, 390S -4.5, 430L -4.5, 600S 2.2, 730S -.8, 860S 0", DUR);
// a: bắt đầu thu lại; b: bùng ra; c: to nhất.
const loe = (a, b, c, to, nho = 0.5) => ({ deu: 90, s: `${a}L 1, ${a + 140}O ${nho}, ${b}L ${nho}, ${c}O ${to}, ${c + 35}L ${to}, ${c + 160}G .94, ${c + 270}G 1`, r: `${a}L 0, ${a + 140}O -20, ${b}L -20, ${c + 40}S 96, ${c + 170}G 90` });
export default {
  y: "Đòn ngang của chữ T bập bênh như cân: nghiêng nhẹ lấy đà rồi quật đầu phải xuống làm đốm lớn bùng sáng, bật lại đầu trái làm đốm nhỏ loé theo, thân chữ oằn qua lại rồi đứng yên",
  spec: spec(DUR, {
    than: { o: "9 15.25", r: "160O 1.5, 200L 1.5, 390S -4.5, 430L -4.5, 600S 2.2, 730S -.8, 860S 0" },
    don: khung(DUR, "9 2.75", undefined, (t) => { const a = THAN(t) / DO; return { r: DON(t), tx: 12.5 * Math.sin(a), ty: 12.5 * (1 - Math.cos(a)) }; }),
    to: { o: "14.5 10.464", ...loe(10, 285, 415, 1.22) },
    cham: { o: "5.25 12.25", ...loe(30, 360, 480, 1.5) },
    nho: { o: "2.875 7.125", ...loe(20, 430, 550, 1.3) },
  }, { tron: true }),
  ve: { outline: chu + dom(2), "outline-duo": chu + dom(1), fill: chu + dom(2), "fill-duo": chu + dom(2, 'opacity=".4"') },
};
