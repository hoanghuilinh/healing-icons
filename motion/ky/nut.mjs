import { spec, net, mang, khoet, den } from "./_dung.mjs";
const VO = "M15.2973 3.6667H8.7027c-.9507 0-1.8293.5067-2.3067 1.3293L3.1093 10.6627c-.48.828-.48 1.848 0 2.676l3.2867 5.6667c.4773.8227 1.356 1.3293 2.3067 1.3293h6.5947c.9507 0 1.8293-.5067 2.3067-1.3293l3.2867-5.6667c.48-.828.48-1.848 0-2.676l-3.2867-5.6667c-.4773-.8227-1.356-1.3293-2.3067-1.3293Z";
const TO = "M21.756 10.16L18.4693 4.4933C17.816 3.3666 16.6 2.6666 15.2986 2.6666H8.7027C7.4 2.6666 6.1854 3.3666 5.5307 4.4933L2.244 10.16C1.5867 11.2947 1.5867 12.7053 2.244 13.84L5.5307 19.5067C6.184 20.6334 7.4 21.3334 8.7014 21.3334H15.2961C16.5988 21.3334 17.8134 20.6334 18.4681 19.5067L21.7548 13.84C22.4121 12.7053 22.4121 11.2947 21.7548 10.16Z";
const tron = (r) => `M${12 - r} 12a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1-${2 * r} 0z`;
/** vo: mốc vỏ đai ốc; lo: mốc lỗ ren (không xoay, trễ theo vỏ). */
export const vanOc = (dur, { vo, lo }) => ({
  spec: spec(dur, { vo: { o: "12 12", deu: 60, ...vo }, lo: { o: "12 12", ...lo } }, { tron: true }),
  ve: {
    outline: net("vo", VO) + net("lo", tron(3), 2), "outline-duo": khoet(den("lo", tron(3)), mang("vo", VO, 2, 'opacity=".3"')) + net("vo", VO) + net("lo", tron(3)),
    fill: khoet(den("lo", tron(3)), mang("vo", TO)), "fill-duo": mang("vo", TO, 2, 'opacity=".4"') + mang("lo", tron(4)),
  },
});
export default {
  y: "Vặn đai ốc: cờ lê vô hình vặn ngược lấy đà, giật nấc thứ nhất gần một phần sáu vòng, đai ốc xô lệch rồi trượt lùi một khấc, giật nấc thứ hai mạnh hơn cho đủ một phần ba vòng, lỗ tròn ì lại rồi mới bị lôi theo, quá một chút rồi siết chặt",
  ...vanOc(900, {
    vo: { r: "130S -11, 165L -11, 290S 47, 365L 41, 530S 131, 590L 129, 740S 118, 850S 120", tx: "130S .6, 165L .6, 290S -1.2, 365L -.8, 520S 1.4, 590L 1.3, 740S -.2, 850S 0", ty: "165L 0, 290S .9, 365L .6, 520S -1.1, 590L -1, 740S .2, 850S 0" },
    lo: { tx: "150S .3, 205L .3, 345S -1.1, 400L -.9, 575S 1.5, 620L 1.4, 770S -.2, 860S 0", ty: "205L 0, 345S .8, 400L .7, 575S -1.1, 620L -1, 770S .2, 860S 0" },
  }),
};
