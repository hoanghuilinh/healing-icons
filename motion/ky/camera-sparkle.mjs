import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const THAN = "M9.7665 2.75H4.75C3.645 2.75 2.75 3.646 2.75 4.75V13.25C2.75 14.354 3.645 15.25 4.75 15.25H13.25C14.355 15.25 15.25 14.354 15.25 13.25V8.1877";
const NEN = "M10.5 2.95701C10.5 3.85614 11.0739 4.66273 11.9362 4.9492L12.739 5.21734L13.007 6.02135C13.2942 6.87963 14.0988 7.45701 15 7.45701C15.0844 7.45701 15.1678 7.45198 15.25 7.44217V13.25C15.25 14.3546 14.3546 15.25 13.25 15.25H4.75C3.64543 15.25 2.75 14.3546 2.75 13.25V4.75C2.75 3.64543 3.64543 2.75 4.75 2.75C5.42387 2.75 10.5 2.5211 10.5 2.95701Z";
const KHOI = "M10.7309 2H4.75C3.23119 2 2 3.23119 2 4.75V13.25C2 14.7688 3.23119 16 4.75 16H13.25C14.7688 16 16 14.7688 16 13.25V7.20419C15.7002 7.36669 15.3585 7.4575 15 7.4575C14.0988 7.4575 13.2948 6.88187 13.0076 6.02358L12.739 5.21783L11.9391 4.95068C11.074 4.66326 10.5 3.85665 10.5 2.9575C10.5 2.61738 10.5821 2.29049 10.7309 2Z";
const DOM = "M17.589 2.3885L16.074 1.8825L15.569 .3675C15.405-.1225 14.594-.1225 14.43 .3675L13.925 1.8825L12.41 2.3885C12.165 2.4695 12 2.6995 12 2.9575C12 3.2155 12.165 3.4455 12.41 3.5265L13.925 4.0325L14.43 5.5475C14.512 5.7925 14.742 5.9575 15 5.9575C15.258 5.9575 15.487 5.7925 15.57 5.5475L16.075 4.0325L17.59 3.5265C17.835 3.4455 18 3.2155 18 2.9575C18 2.6995 17.834 2.4705 17.589 2.3885Z";
const tron = (r) => `M9 ${9 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
// Vòng ống kính là đĩa ngoài trừ đĩa trong, hai đĩa thu theo cùng một bán kính: khép lại tới đâu nét vẫn dày đúng 1,5, khép hết thành một chấm đặc.
// [lúc, đường cong, bán kính mép ngoài của vòng]
const MOC = [[90, "O", 3.7], [120, "G", 3.7], [235, "F", 1.5], [275, "L", 1.5], [410, "O", 3.9], [450, "G", 3.9], [600, "G", 3.38], [740, "G", 3.5]];
const theo = (f) => MOC.map(([t, e, r]) => `${t}${e} ${f(r).toFixed(4)}`).join(", ");
const vong = (c) => khoet(den("trong", tron(2)), mang("kinh", tron(3.5), c), "k");
// Đốm to nhất lúc đang chéo góc; chạm mép trên và mép phải nên giữ lùi vào trong 0,1 tới sát lúc hết. Khe đi theo đốm để lúc loé to không dính vào góc máy.
const KHE = `<path data-part="dom" fill="#000" stroke="#000" stroke-width="2.7" stroke-linejoin="round" d="${DOM}"/>`;
export default {
  y: "Màn trập khép ống kính lại còn một chấm, đốm sáng thu nhỏ nén lại, rồi ống kính bật mở cùng lúc đốm loé bùng như đèn chớp, máy giật ngả ra sau",
  spec: spec(860, {
    than: { o: "14 15", r: "318G 0, 455O -5, 490G -5, 660G .8, 790G 0", tx: "318G 0, 455O -.5, 490G -.5, 660G .06, 790G 0" },
    kinh: { o: "9 9", up: "than", s: theo((r) => r / 3.5) },
    trong: { o: "9 9", up: "than", s: theo((r) => (r - 1.5) / 2) },
    giua: { o: "9 9", up: "than", s: theo((r) => (r - .75) / 2.75) },
    lo: { o: "9 9", up: "than", s: theo((r) => (r - .5) / 3) },
    dom: { o: "15 2.9575", deu: 90, s: "150O .5, 265G .5, 348S 1.16, 392G 1, 490G 1.03, 620G .95, 740G 1", r: "150O -18, 265G -18, 430S 95, 490G 95, 620G 88.5, 740G 90", tx: "150O -.1, 265G -.1, 330G -.2, 480L -.2, 620G -.1, 854L -.1, 859L 0", ty: "150O .1, 265G .1, 330G .2, 480L .2, 620G .1, 854L .1, 859L 0" },
  }, { tron: true }),
  ve: {
    outline: net("than", THAN) + vong(2) + mang("dom", DOM, 2),
    "outline-duo": mo(0.3, khoet(KHE + den("giua", tron(2.75)), mang("than", NEN, 2))) + net("than", THAN) + vong(1) + mang("dom", DOM),
    fill: khoet(KHE + den("lo", tron(3)), mang("than", KHOI)) + mang("dom", DOM, 2),
    "fill-duo": khoet(KHE, mang("than", KHOI, 2, 'opacity=".4"')) + mang("kinh", tron(3.5)) + mang("dom", DOM),
  },
};
