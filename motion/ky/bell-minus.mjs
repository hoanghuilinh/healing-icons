import { spec, net, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { dauTru } from "./filter-minus.mjs";
const VO = "M9 1.75C6.377 1.75 4.25 3.877 4.25 6.5V10.75C4.25 11.855 3.355 12.75 2.25 12.75H15.75C14.645 12.75 13.75 11.855 13.75 10.75V6.75", LAC = "M10.5 15.3843C10.2005 15.9018 9.6409 16.25 9 16.25C8.3591 16.25 7.7995 15.9018 7.5 15.3843";
const NEN = "M9.56094 2.23437C9.21178 2.63079 8.99999 3.18021 8.99999 3.75C8.99999 4.99264 10.0074 6 11.25 6H13.724C13.7412 6.16432 13.75 6.33113 13.75 6.5V10.7869C13.75 11.8919 14.645 12.7869 15.75 12.7869H2.25C3.355 12.7869 4.25 11.8919 4.25 10.7869V6.5C4.25 3.877 6.377 1.75 9 1.75C9.18061 1.75 9.56094 1.7209 9.56094 2.23437Z";
const VOT = "M15.75 12c-.689 0-1.25-.561-1.25-1.25V6.5C14.5 3.467 12.033 1 9 1a5.506 5.506 0 0 0-5.5 5.5v4.25c0 .689-.561 1.25-1.25 1.25a.75.75 0 0 0 0 1.5h13.5a.75.75 0 0 0 0-1.5", LACT = "M7.801 15a.5.5 0 0 0-.489.603C7.485 16.425 8.18 17 9.001 17s1.516-.575 1.689-1.397a.5.5 0 0 0-.489-.603z";
const DUR = 900, T = 320;
// Lấy đà: dấu trừ lùi về mép phải và còn dài 2,5, để không đứng ngay trên vách chuông ngắn mà thành chữ i. Đầu trái dấu trừ chạm vai chuông lúc T rồi đẩy đi tiếp, chuông dạt đúng quãng đó nên khe giữa hai thứ không hẹp lại.
const D = dauTru(DUR, 3.75, [[0, "L", 11.25, 16.25], [160, "O", 14.6, 17.1], [205, "L", 14.6, 17.1], [T, "F", 11.05, 16.7], [T + 105, "O", 9.95, 17.05], [T + 145, "L", 9.95, 17.05], [630, "G", 11.45, 16.1], [770, "G", 11.25, 16.25]]);
const NGANG = `${T}L 0, ${T + 110}O -.95, ${T + 150}L -.95, 640G .15, 780G 0`;
// Khoảng hở 1,5 đi theo dấu.
const HO = netDen("yen", "M16.25 3.75H11.25", 4.5) + D.ho;
export default {
  y: "Dấu trừ lùi về mép phải và co ngắn lại, rồi phóng dài ra xô vào vai chuông, chuông bị đẩy dạt sang bên làm chân chuông văng ngược lại, quả lắc trễ theo rồi tắt dần",
  spec: spec(DUR, {
    ...D.bp,
    vo: { o: "9 1.6", tx: NGANG, r: `${T}L 0, ${T + 130}O -7, ${T + 155}L -7, 620S 3.4, 740S -1.2, 850S 0` },
    lac: { o: "9 1.6", tx: NGANG, ty: `${T + 20}L 0, ${T + 150}O .4, 560G .4, 740G 0`, r: `${T + 20}L 0, ${T + 190}O -15, 680S 7.5, 800S -2.6, 890S 0` },
  }, { tron: true }),
  ve: {
    outline: net("vo", VO) + net("lac", LAC, 2) + D.ve(2),
    "outline-duo": khoet(HO, mang("vo", NEN, 2, 'opacity=".3"')) + net("vo", VO) + net("lac", LAC) + D.ve(1),
    fill: khoet(HO, mang("vo", VOT)) + mang("lac", LACT, 2) + D.ve(2),
    "fill-duo": khoet(HO, mang("vo", VOT, 2, 'opacity=".4"')) + mang("lac", LACT) + D.ve(1),
  },
};
