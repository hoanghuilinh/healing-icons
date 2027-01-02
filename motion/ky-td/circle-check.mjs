import { spec } from "./_td.mjs";
import goc from "../ky/circle-check.mjs";
// Vòng là quả bóng, nét tích là cái chân ở trong: root đưa cả hai đi, tich chỉ vung riêng trong lòng vòng.
export default {
  y: "Nét tích ngả ra sau lấy đà làm vòng lăn lùi một chút, rồi quất mạnh vào thành phải như cú sút, hất cả vòng bay vọt ra ngoài góc trên phải, rơi xuống lún nhẹ rồi lăn về chỗ",
  spec: spec(1020, {
    root: { o: "12 12", tx: "180S -.7, 285F .2, 440O 3.2, 600S 4, 860S -.25, 980S 0", ty: "285L 0, 430O -3.7, 590F 0, 645O .7, 760S -.1, 860S 0", r: "180S -4, 285F 1, 440O 11, 600S 16, 860S -1.5, 980S 0" },
    vong: { o: "12 22.6667", sy: "590L 1, 645O .94, 770S 1.02, 880S 1", sx: "590L 1, 645O 1.03, 770S .99, 880S 1" },
    tich: { o: "10.6667 15.6667", d: "170S .08, 285F 0", r: "170S -9, 290F 8, 440O 2, 620S -7, 800S 3, 940S 0", s: "170S .95, 290F 1.09, 440S 1, 940S 1", tx: "170S -.2, 290F .1, 440S 0, 940S 0", ty: "590L 0, 655O .9, 790S 0" },
  }, { tron: true }),
  ve: goc.ve,
};
