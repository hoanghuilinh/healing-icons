import { spec, net, mang } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
// Chữ T là một chiếc cân: thân cắm ở chân, đòn ngang bập bênh trên đỉnh thân. Nét chỉ xoay nên luôn đủ dày và luôn dính nhau ở đỉnh.
const NHO = "M5.9907,9.0253l-1.2613-.42-.4213-1.2627c-.136-.408-.812-.408-.948,0l-.4213,1.2627-1.2613,.42c-.204,.068-.3427,.2587-.3427,.4747s.1387,.4067,.3427,.4747l1.2613,.42,.4213,1.2627c.068,.204,.2587,.3413,.4733,.3413s.4067-.1387,.4733-.3413l.4213-1.2627,1.2613-.42c.204-.068,.3427-.2587,.3427-.4747s-.1387-.4067-.3427-.4747Z", TO = "M22.2107,13.32l-1.684-.5613-.5613-1.684c-.1827-.544-1.0827-.544-1.2653,0l-.5613,1.684-1.684,.5613c-.272,.0907-.456,.3453-.456,.632s.184,.5413,.456,.632l1.684,.5613,.5613,1.684c.0907,.272,.3467,.456,.6333,.456s.5413-.184,.6333-.456l.5613-1.684,1.684-.5613c.272-.0907,.456-.3453,.456-.632s-.184-.5413-.456-.632Z", CHAM = "M7 17.3333a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const chu = net("than", "M12 3.6667V20.3333") + net("don", "M19 3.6667H5"), dom = (c, them = "") => mang("nho", NHO, c, them) + mang("to", TO, c, them) + mang("cham", CHAM, c, them);
const DUR = 920, DO = 180 / Math.PI;
const DON = doc("160O -7, 200L -7, 380S 19, 420L 19, 590S -9, 720S 3.5, 850S 0", DUR), THAN = doc("160O 1.5, 200L 1.5, 390S -4.5, 430L -4.5, 600S 2.2, 730S -.8, 860S 0", DUR);
// a: bắt đầu thu lại; b: bùng ra; c: to nhất.
const loe = (a, b, c, to, nho = 0.5) => ({ deu: 90, s: `${a}L 1, ${a + 140}O ${nho}, ${b}L ${nho}, ${c}O ${to}, ${c + 35}L ${to}, ${c + 160}G .94, ${c + 270}G 1`, r: `${a}L 0, ${a + 140}O -20, ${b}L -20, ${c + 40}S 96, ${c + 170}G 90` });
export default {
  y: "Đòn ngang của chữ T bập bênh như cân: nghiêng nhẹ lấy đà rồi quật đầu phải xuống làm đốm lớn bùng sáng, bật lại đầu trái làm đốm nhỏ loé theo, thân chữ oằn qua lại rồi đứng yên",
  spec: spec(DUR, {
    than: { o: "12 20.3333", r: "160O 1.5, 200L 1.5, 390S -4.5, 430L -4.5, 600S 2.2, 730S -.8, 860S 0" },
    don: khung(DUR, "12 3.6667", undefined, (t) => { const a = THAN(t) / DO; return { r: DON(t), tx: 16.6667 * Math.sin(a), ty: 16.6667 * (1 - Math.cos(a)) }; }),
    to: { o: "19.3333 13.952", ...loe(10, 285, 415, 1.22) },
    cham: { o: "7 16.3333", ...loe(30, 360, 480, 1.5) },
    nho: { o: "3.8333 9.5", ...loe(20, 430, 550, 1.3) },
  }, { tron: true }),
  ve: { outline: chu + dom(2), "outline-duo": chu + dom(1), fill: chu + dom(2), "fill-duo": chu + dom(2, 'opacity=".4"') },
};
