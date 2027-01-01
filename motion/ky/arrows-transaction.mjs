import { mang, mo, net } from "./_dung.mjs";
import { ten, veBo } from "./arrows-opposite-direction-x.mjs";
import { capDoi } from "./arrows-reduce-x.mjs";
// Chuyền xu: ngạnh trong của mỗi mũi tên là bàn tay. Dùng: chuyen(dur, tren, duoi, { tx, ty }): mũi dương là đi theo hướng nó chỉ (ra ngoài), xoe dương là ngạnh ngả theo để đỡ xu.
const A = ten("a", [2.3333, 5.6667], [9.6667, 5.6667], [[5.6667, 9], [5.6667, 2.3333]], { xoe: true });
const B = ten("b", [21.6667, 18.3333], [14.3333, 18.3333], [[18.3333, 15], [18.3333, 21.6667]], { xoe: true });
const hai = capDoi(A, B), XU = "M12 15.3333C13.8409 15.3333 15.3333 13.8409 15.3333 12 15.3333 10.1591 13.8409 8.6667 12 8.6667 10.1591 8.6667 8.6667 10.1591 8.6667 12 8.6667 13.8409 10.1591 15.3333 12 15.3333Z", DIA = "M12 16.3333C14.3932 16.3333 16.3333 14.3932 16.3333 12 16.3333 9.6068 14.3932 7.6667 12 7.6667 9.6068 7.6667 7.6667 9.6068 7.6667 12 7.6667 14.3932 9.6068 16.3333 12 16.3333Z";
// nghieng: { tren, duoi } độ, cả mũi tên vung quanh đuôi như cây vợt (âm là quật vào xu, dương là bị hất ra).
export const chuyen = (dur, tren, duoi, xu, nghieng) => hai(dur, nghieng ? { ...tren, up: "qa" } : tren, nghieng ? { ...duoi, up: "qb" } : duoi, { xu: { o: "12 12", ...xu }, ...(nghieng ? { qa: { o: "9.6667 5.6667", r: nghieng.tren }, qb: { o: "14.3333 18.3333", r: nghieng.duoi } } : {}) });
const M = veBo([
  { net: "M5.6667 9 2.3333 5.6667 5.6667 2.3333M2.3333 5.6667H9.6667", dong: A.net, to: "M4.748 6.6667h4.9187c.552 0 1-.448 1-1s-.448-1-1-1H4.748l1.6267-1.6267c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0L1.6267 4.96c-.3907.3907-.3907 1.024 0 1.4147l3.3333 3.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-1.6267-1.6267Z" },
  { net: "M18.3333 21.6667 21.6667 18.3333 18.3333 15M21.6667 18.3333H14.3333", dong: B.net, to: "m22.3733 17.6267-3.3333-3.3333c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.6267 1.6267h-4.9187c-.552 0-1 .448-1 1s.448 1 1 1h4.9187l-1.6267 1.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.3333-3.3333c.3907-.3907.3907-1.024 0-1.4147Z" },
]);
export default {
  y: "Ngạnh của tên trên gạt đồng xu văng chéo lên bên phải, ngạnh tên dưới ngả ra đỡ, bị đẩy giật tới rồi gạt trả, xu văng chéo xuống bên trái hích vào ngạnh tên trên rồi trôi về giữa",
  spec: chuyen(920,
    { mui: "135S 1.15, 160L 1.15, 330S -2.4, 370L -2.4, 470S 0, 575O 1.15, 610L 1.15, 860G 0", duoi: "135S .4, 160L .4, 330S -1.2, 370L -1.2, 470S 0, 575O .2, 610L .2, 860G 0", xoe: "135S 6, 160L 6, 330S -7, 370L -7, 470S 3, 555O 12, 610L 12, 860G 0" },
    { mui: "240L 0, 355O 1.15, 385L 1.15, 560S -2.4, 605L -2.4, 800G .25, 890G 0", duoi: "240L 0, 355O .2, 385L .2, 560S -1.2, 605L -1.2, 800G 0, 890G 0", xoe: "210L 0, 325O 12, 385L 12, 560S -7, 605L -7, 800G 1, 890G 0" },
    { tx: "180L 0, 350S 3.8, 385L 3.8, 565S -3.8, 600L -3.8, 820G .3, 900G 0", ty: "180L 0, 350S -2.1, 385L -2.1, 565S 2.1, 600L 2.1, 820G -.15, 900G 0" }),
  ve: {
    outline: net("xu", XU, 2) + M.outline,
    "outline-duo": mang("xu", XU, 2, 'opacity=".3"') + net("xu", XU) + M["outline-duo"],
    fill: mang("xu", DIA, 2) + M.fill,
    "fill-duo": mo(0.4, mang("xu", DIA, 2)) + M["fill-duo"],
  },
};
