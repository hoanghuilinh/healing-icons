import { spec, net, mang, AN } from "./_dung.mjs";
import { hienDong, yenNghi } from "./arrow-trend-down.mjs";
const O = "M17 10.3333H11C9.8954 10.3333 9 11.2288 9 12.3333V18.3333C9 19.4379 9.8954 20.3333 11 20.3333H17C18.1045 20.3333 19 19.4379 19 18.3333V12.3333C19 11.2288 18.1045 10.3333 17 10.3333Z", TO = "M17 9.3333H11C9.3431 9.3333 8 10.6765 8 12.3333V18.3333C8 19.9901 9.3431 21.3333 11 21.3333H17C18.6568 21.3333 20 19.9901 20 18.3333V12.3333C20 10.6765 18.6568 9.3333 17 9.3333Z";
// Thân mũi tên là một nét liền vẽ dài quá đỉnh mũi DU đơn vị, dài ngắn bằng kênh d; cung chẻ khúc 15 độ để nét chạy không hụt.
const DU = 9, TAM = [8.3333, 9.6667], R = 5.3333, DAI = (Math.PI / 2) * R + 3 + DU, so = (n) => +n.toFixed(4);
const CUNG = Array.from({ length: 6 }, (_, i) => { const a = ((i + 1) * Math.PI) / 12; return `A${R} ${R} 0 0 1 ${so(TAM[0] - R * Math.cos(a))} ${so(TAM[1] - R * Math.sin(a))}`; }).join("");
/** ten: kênh của cả mũi tên (quanh tâm cung); vuon: mũi vươn thêm về bên phải (âm là rụt), đơn vị; o: kênh của ô vuông. */
export const giatDay = (dur, { ten, vuon, o }) => {
  const op = hienDong(dur), d = `0L ${so(DU / DAI / 1.01)}, ` + vuon.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => so((DU - x) / DAI / 1.01));
  return spec(dur, { ten: { o: TAM.join(" "), ...ten }, yen: yenNghi(dur), than: { o: "11.3333 4.3333", up: "ten", d, op }, dau: { o: "11.3333 4.3333", up: "ten", tx: vuon, op }, o: { o: "14 15.3333", deu: 90, ...o } }, { tron: true });
};
const than = (c) => net("than", `M3 9.6667${CUNG}H${so(11.3333 + DU)}`, c, AN) + net("dau", "M8.3333 1.3333L11.3333 4.3333L8.3333 7.3333", c, AN);
const ten = (c) => net("yen", "M3 9.6667c0-2.9453 2.388-5.3333 5.3333-5.3333h3", c) + net("yen", "M8.3333 1.3333L11.3333 4.3333L8.3333 7.3333", c) + than(c);
export const VE = {
  outline: net("o", O) + ten(2), "outline-duo": mang("o", O, 2, 'opacity=".3"') + net("o", O) + ten(1),
  fill: mang("o", TO) + mang("yen", "m9.04 8.04 3-3c.3907-.3907.3907-1.024 0-1.4147L9.04.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.2933 1.2933h-.5853C4.8413 3.3333 2 6.1747 2 9.6667c0 .552.448 1 1 1s1-.448 1-1c0-2.3893 1.944-4.3333 4.3333-4.3333h.5853l-1.2933 1.2933c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933Z", 2) + than(2),
  "fill-duo": mang("o", TO, 2, 'opacity=".4"') + mang("yen", "M9.04 8.0401 12.04 5.0401C12.4307 4.6494 12.4307 4.016 12.04 3.6254L9.04.6267C8.6493.236 8.016.236 7.6253.6267 7.2347 1.0173 7.2347 1.6507 7.6253 2.0414L8.9187 3.3347H8.3333C4.8413 3.3333 2 6.1747 2 9.6667 2 10.2187 2.448 10.6667 3 10.6667 3.552 10.6667 4 10.2187 4 9.6667 4 7.2774 5.944 5.3334 8.3333 5.3334H8.9187L7.6253 6.6267C7.2347 7.0173 7.2347 7.6507 7.6253 8.0414 7.82 8.236 8.076 8.3347 8.332 8.3347 8.588 8.3347 8.844 8.2374 9.0387 8.0414L9.04 8.0401Z") + than(1),
};
const DUR = 1050;
export default {
  y: "Con quay giật dây: mũi tên rụt lại ghì ô vuông lún xuống rồi giật vọt sang phải như rút dây, ô quay tít hơn một vòng, chậm dần thì chao đảo đứng trên một góc rồi ngồi phịch xuống",
  spec: giatDay(DUR, {
    ten: { r: "116.667S -10, 150L -10, 250F 0" },
    vuon: "116.667S -.9, 150L -.9, 250F 5.6, 333.333L 5.6, 533.333S -.9, 700S .3, 850S 0",
    o: {
      r: "116.667S -16, 150L -16, 216.667S 32, 433.333L 301, 483.333L 351, 533.333L 387, 583.333L 409, 650S 400, 666.667L 401.5, 683.333L 406, 700L 415, 716.667L 431, 733.333L 450, 783.333O 445, 883.333S 450",
      tx: "150L 0, 300S 1, 450S -1, 600S .6, 733.333S 0", ty: "116.667S 1, 433.333L 1, 583.333S 0, 666.667L 0, 733.333F .7, 816.667S -.3, 933.333S 0",
    },
  }),
  ve: VE,
};
