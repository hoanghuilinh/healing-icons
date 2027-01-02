import { spec, net, mo } from "./_dung.mjs";
// ===== Hai dấu tích đập tay: hai dấu cùng dáng nên khi áp vào nhau thì cả hai nhánh song song sát nhau như hai lòng bàn tay =====
const DT = (y) => `M3 ${y + 7.8547}L4.812 ${y + 9.6667}L9.3413 ${y + 3.7773}`, DONG = [7, 17], so = (d) => d.replace(/\d+\.\d+/g, (x) => +(+x).toFixed(4));
/** tren, duoi: mốc tx, ty, r của từng dấu quanh khuỷu; d0, d1: mốc hai dòng. Hai dấu cách nhau 10, chạm khi tổng quãng đi vào khoảng 5,8 (khe giữa hai nhánh dài 0,55). */
export const dapTay = (dur, { tren, duoi, d0, d1 }) => {
  const hai = (c) => [0, 1].map((i) => net(`t${i}`, so(DT(i * 10)), c)).join(""), dong = (c) => DONG.map((y, i) => net(`d${i}`, `M13 ${y}H21.6667`, c)).join("");
  return {
    spec: spec(dur, { t0: { o: "4.812 9.6667", ...tren }, t1: { o: "4.812 19.6667", ...duoi }, d0: { o: "17.3333 7", ...d0 }, d1: { o: "17.3333 17", ...d1 } }),
    ve: { outline: hai(1) + dong(2), "outline-duo": hai(1) + dong(1), fill: hai(1) + dong(2), "fill-duo": mo(0.4, dong(2)) + hai(1) },
  };
};
export default {
  y: "Đập tay: dấu tích trên vung ngược lên, dấu tích dưới hạ tay xuống lấy đà, rồi hai dấu lao vào nhau, hai nhánh dài áp đét sát như hai lòng bàn tay, tiếng đập hất hai dòng chữ dạt ra, rồi hai tay bật rời nhau về hàng",
  ...dapTay(880, {
    tren: { ty: "130S -1, 155L -1, 270F 2.9, 310L 2.9, 460O -1, 630S .25, 780S 0", r: "130S -11, 155L -11, 270F 0, 310L 0, 460O -8, 640S 2, 790S 0" },
    duoi: { ty: "130S 1, 155L 1, 270F -2.9, 310L -2.9, 460O 1, 630S -.25, 780S 0", r: "130S 9, 155L 9, 270F 0, 310L 0, 460O 8, 640S -2, 790S 0" },
    d0: { ty: "268L 0, 360O -1.5, 510S .7, 650S -.25, 790S 0", r: "268L 0, 365O -7, 520S 3.5, 660S -1, 800S 0", tx: "268L 0, 360O .8, 560S 0" },
    d1: { ty: "268L 0, 360O 1.5, 510S -.7, 650S .25, 790S 0", r: "268L 0, 365O 7, 520S -3.5, 660S 1, 800S 0", tx: "268L 0, 360O .8, 560S 0" },
  }),
};
