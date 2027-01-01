import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { NGHI, ten } from "./arrows-opposite-direction-x.mjs";
import { khuyet } from "./circle-dollar-down.mjs";
import { vongHe } from "./circle-arrow-in.mjs";
// Gốc của các vòng có miệng 45 độ ở góc dưới phải (circle-coin-in, -out, circle-dollar-in, -out): vòng `V45`; chỗ khuyết quanh tên: `khuyet` ở circle-dollar-down.mjs.
export const V45 = vongHe({ h: 45, he: [39.87] });
export const CUNG = "M21.6231 12.8639C21.6484 12.5787 21.6667 12.2916 21.6667 12 21.6667 6.6615 17.3388 2.3333 12 2.3333S2.3333 6.6615 2.3333 12 6.6612 21.6667 12 21.6667C12.2917 21.6667 12.5788 21.6484 12.8639 21.6231";
/** Vòng hở ở bản tô, path gốc. */
export const CUNG_TO = "m12.7748 20.6269c-.2552.0228-.5131.0397-.7748.0397-4.7787 0-8.6667-3.888-8.6667-8.6667s3.888-8.6667 8.6667-8.6667 8.6667 3.888 8.6667 8.6667c0 .2624-.0169.5208-.0391.7773-.0481.5501.3593 1.0352.9101 1.0827.5429.0585 1.0339-.3593 1.082-.9095.0273-.3139.0469-.6296.0469-.9505 0-5.8815-4.7852-10.6667-10.6667-10.6667S1.3333 6.1185 1.3333 12s4.7852 10.6667 10.6667 10.6667c.3216 0 .6393-.0195.9519-.0475.5508-.0495.9571-.5352.9076-1.0853s-.5443-.9564-1.0847-.9069Z";
export const DIA9 = "M2.3333 12a9.6667 9.6667 0 1 0 19.3333 0a9.6667 9.6667 0 1 0 -19.3333 0Z", DIA = "M1.3333 12a10.6667 10.6667 0 1 0 21.3333 0a10.6667 10.6667 0 1 0 -21.3333 0Z";
export const TEN_VAO = ["M19.6667 23 16.3333 19.6667 19.6667 16.3333", "M16.3333 19.6667H23"];
export const TEN_VAO_TO = "m23 18.6667h-4.2527l1.6263-1.6263c.3907-.3907.3907-1.0235 0-1.414s-1.0235-.3907-1.414 0l-3.3333 3.3333c-.3907.3907-.3907 1.0235 0 1.414l3.3333 3.3333c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929c.3907-.3907.3907-1.0235 0-1.414l-1.6263-1.6263h4.2527c.5521 0 1-.4479 1-1s-.4479-1-1-1Z";
export const A_VAO = ten("a", [16.3333, 19.6667], [23, 19.6667], [[19.6667, 16.3333], [19.6667, 23]], { them: 2, xoe: true });
// Hình thoi: ô vuông 5.6568, bo .6667, xoay 45 độ quanh tâm.
export const THOI = "M15.5287 12.4714 12.4714 15.5287A.6667 .6667 0 0 1 11.5286 15.5287L8.4713 12.4714A.6667 .6667 0 0 1 8.4713 11.5286L11.5286 8.4713A.6667 .6667 0 0 1 12.4714 8.4713L15.5287 11.5286A.6667 .6667 0 0 1 15.5287 12.4714Z";
export const THOI_TO = "M10.8216 7.7643 7.7643 10.8216c-.6497.6497-.6497 1.7071 0 2.3568l3.0573 3.0573c.3243.3249.7513.4876 1.1784.4876s.8541-.1628 1.1784-.4876l3.0573-3.0573c.6497-.6497.6497-1.7071 0-2.3568l-3.0573-3.0573c-.6484-.6497-1.7083-.6497-2.3568 0Z";
export const lan = (dur, { ten: t, vong, xu, khe }) => spec(dur, { ...NGHI(dur), ...V45.di(dur, vong), ...A_VAO.di(dur, t), xu: { o: "12 12", deu: 90, tx: xu.di, ty: xu.xuong ?? xu.di, r: xu.r }, kh: { o: "12 12", ...khe } }, { tron: true });
export default {
  y: "Mũi tên rụt lại rồi thọc vào miệng vòng, ngạnh quẹt vào cạnh đồng xu làm nó lăn lộn lên góc trên trái, cụng vào thành làm cả vòng giật theo, rồi xu lăn nốt về giữa",
  spec: lan(940, {
    ten: {
      mui: "2L 0, 140S -1.3, 150L -1.3, 280S 3, 340L 3, 660S -.15, 860G .13, 920G 0",
      duoi: "2L .14, 140S .14, 150L .14, 280S 2.6, 340L 3, 660S .13, 860G .13, 920G 0",
      xoe: "140S 3, 150L 3, 280S -5, 340L 4, 660S 0, 860G 0",
      ty: "3S -.2, 60S -.36, 150L -.36, 280S -1.2, 340L -1.2, 660S -.13, 860L -.13, 920G 0",
    },
    khe: { tx: "150L 0, 280S -1.9, 340L -1.9, 660S 0", ty: "150L 0, 280S -.8, 340L -.8, 660S 0" },
    xu: { di: "238L 0, 410S -2.2, 450L -2.2, 790S .2, 900G 0", r: "238L 0, 420S 95, 450L 97, 790S 183, 900G 180" },
    vong: { he: "150L 0, 275S 13, 420L 13, 720S 0", he2: "1L 0", dat: "385L 0, 475S 1.35, 720S -.2, 880G 0", doc: "385L 0, 465S -.03, 620S 0, 880G 0", ngang: "385L 0, 465S .02, 620S 0, 880G 0" },
  }),
  ve: {
    outline: TEN_VAO.map((d) => net("yen", d, 2)).join("") + A_VAO.net(2) + net("yen", CUNG) + V45.net(1) + net("xu", THOI),
    "outline-duo": khoet(khuyet(TEN_VAO.join(""), true) + den("xu", THOI), mang("vg", DIA9, 2, 'opacity=".3"'), "n") + net("yen", CUNG) + V45.net(1) + TEN_VAO.map((d) => net("yen", d)).join("") + A_VAO.net(1) + net("xu", THOI),
    fill: mang("yen", CUNG_TO) + V45.net(1) + mang("yen", TEN_VAO_TO, 2) + A_VAO.net(2) + mang("xu", THOI_TO),
    "fill-duo": mo(0.4, mang("yen", CUNG_TO, 2) + V45.net(2)) + mang("yen", TEN_VAO_TO) + A_VAO.net(1) + mang("xu", THOI_TO),
  },
};
