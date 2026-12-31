import { spec, net, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { dauTru } from "./filter-minus.mjs";
const VO = "M12 2.3333C8.5027 2.3333 5.6667 5.1693 5.6667 8.6667V14.3333C5.6667 15.8067 4.4733 17 3 17H21C19.5267 17 18.3333 15.8067 18.3333 14.3333V9", LAC = "M14 20.5124C13.6007 21.2024 12.8545 21.6667 12 21.6667C11.1455 21.6667 10.3993 21.2024 10 20.5124";
const NEN = "M12.7479 2.9792C12.2824 3.5077 12 4.2403 12 5C12 6.6569 13.3432 8 15 8H18.2987C18.3216 8.2191 18.3333 8.4415 18.3333 8.6667V14.3825C18.3333 15.8559 19.5267 17.0492 21 17.0492H3C4.4733 17.0492 5.6667 15.8559 5.6667 14.3825V8.6667C5.6667 5.1693 8.5027 2.3333 12 2.3333C12.2408 2.3333 12.7479 2.2945 12.7479 2.9792Z";
const VOT = "M21 16c-.9187 0-1.6667-.748-1.6667-1.6667V8.6667C19.3333 4.6227 16.044 1.3333 12 1.3333a7.3413 7.3413 0 0 0-7.3333 7.3333v5.6667c0 .9187-.748 1.6667-1.6667 1.6667a1 1 0 0 0 0 2h18a1 1 0 0 0 0-2", LACT = "M10.4013 20a.6667.6667 0 0 0-.652.804C9.98 21.9 10.9067 22.6667 12.0013 22.6667s2.0213-.7667 2.252-1.8627a.6667.6667 0 0 0-.652-.804z";
const DUR = 900, T = 320;
// Lấy đà: dấu trừ lùi về mép phải và còn dài 2,5, để không đứng ngay trên vách chuông ngắn mà thành chữ i. Đầu trái dấu trừ chạm vai chuông lúc T rồi đẩy đi tiếp, chuông dạt đúng quãng đó nên khe giữa hai thứ không hẹp lại.
const D = dauTru(DUR, 5, [[0, "L", 15, 21.6667], [160, "O", 19.4667, 22.8], [205, "L", 19.4667, 22.8], [T, "F", 14.7333, 22.2667], [T + 105, "O", 13.2667, 22.7333], [T + 145, "L", 13.2667, 22.7333], [630, "G", 15.2667, 21.4667], [770, "G", 15, 21.6667]]);
const NGANG = `${T}L 0, ${T + 110}O -1.2667, ${T + 150}L -1.2667, 640G .2, 780G 0`;
// Khoảng hở 1,5 đi theo dấu.
const HO = netDen("yen", "M21.6667 5H15", 6) + D.ho;
export default {
  y: "Dấu trừ lùi về mép phải và co ngắn lại, rồi phóng dài ra xô vào vai chuông, chuông bị đẩy dạt sang bên làm chân chuông văng ngược lại, quả lắc trễ theo rồi tắt dần",
  spec: spec(DUR, {
    ...D.bp,
    vo: { o: "12 2.1333", tx: NGANG, r: `${T}L 0, ${T + 130}O -7, ${T + 155}L -7, 620S 3.4, 740S -1.2, 850S 0` },
    lac: { o: "12 2.1333", tx: NGANG, ty: `${T + 20}L 0, ${T + 150}O .5333, 560G .5333, 740G 0`, r: `${T + 20}L 0, ${T + 190}O -15, 680S 7.5, 800S -2.6, 890S 0` },
  }, { tron: true }),
  ve: {
    outline: net("vo", VO) + net("lac", LAC, 2) + D.ve(2),
    "outline-duo": khoet(HO, mang("vo", NEN, 2, 'opacity=".3"')) + net("vo", VO) + net("lac", LAC) + D.ve(1),
    fill: khoet(HO, mang("vo", VOT)) + mang("lac", LACT, 2) + D.ve(2),
    "fill-duo": khoet(HO, mang("vo", VOT, 2, 'opacity=".4"')) + mang("lac", LACT) + D.ve(1),
  },
};
