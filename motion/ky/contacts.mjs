import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
const DAU = "M12 11.3847C12.9344 11.3847 13.692 10.6273 13.692 9.6927 13.692 8.758 12.9344 8.0007 12 8.0007 11.0656 8.0007 10.308 8.758 10.308 9.6927 10.308 10.6273 11.0655 11.3847 12 11.3847Z", VAI = "M14.9307 15.882C15.46 15.7153 15.7387 15.1313 15.5133 14.6233 14.916 13.2753 13.5693 12.334 12 12.334 10.4307 12.334 9.084 13.2753 8.4867 14.6233 8.2627 15.1313 8.54 15.7153 9.0693 15.882 9.8227 16.1193 10.8213 16.334 12 16.334 13.1787 16.334 14.176 16.1193 14.9307 15.882Z";
const THE = "M18.3333 17.6673V6.334C18.3333 4.8607 17.1395 3.6673 15.6667 3.6673H8.3333C6.8605 3.6673 5.6667 4.8607 5.6667 6.334V17.6673C5.6667 19.1407 6.8605 20.334 8.3333 20.334H15.6667C17.1395 20.334 18.3333 19.1407 18.3333 17.6673Z", PHAI = "M22.3333 5.6673V18.334", TRAI = "M1.6667 5.6673V18.334";
const THET = "M15.6667 2.6667H8.3333C6.3107 2.6667 4.6667 4.3107 4.6667 6.3333V17.6667C4.6667 19.6893 6.3107 21.3333 8.3333 21.3333H15.6667C17.6893 21.3333 19.3333 19.6893 19.3333 17.6667V6.3333C19.3333 4.3107 17.6893 2.6667 15.6667 2.6667Z";
const vach = (c) => net("trai", TRAI, c) + net("phai", PHAI, c), nguoi = (c) => mang("dau", DAU, c) + mang("vai", VAI, c);
const DUR = 920, TX = "140O -.8, 180L -.8, 350O 4.5, 430L 4.4, 610S -.8, 780G .1333, 900G 0", the = doc("tx", TX, DUR);
export default {
  y: "Lướt danh thiếp: thẻ giữa nhích sang trái lấy đà rồi trượt vọt sang phải, mép thẻ ập khít lên vạch bên phải, vạch trái trườn theo sau, rồi cả dãy lướt ngược về, người trong thẻ xô theo quán tính",
  spec: spec(DUR, {
    // Đi 4 đơn vị thì mép phải của thẻ trùng khít vạch phải; từ đó thẻ đẩy vạch đi cùng.
    the: { o: "12 12", tx: TX },
    dau: { o: "12 9.6927", up: "the", tx: "180L 0, 290O -1.7, 420G .9, 460L .9, 600S 1.1, 740G -.5, 880G 0" },
    vai: { o: "12 14.334", up: "the", tx: "180L 0, 285O -1.2, 405G .5, 450L .5, 590S .7, 730G -.3, 870G 0" },
    phai: { o: "22.3333 12", tx: ghi((t) => Math.max(0, the(t) - 4), DUR) },
    trai: { o: "1.6667 12", tx: "250L 0, 440O 3.2, 470L 3.2, 625S -.6, 780G .0667, 900G 0" },
  }),
  ve: {
    outline: vach(2) + net("the", THE) + nguoi(2),
    "outline-duo": vach(1) + mang("the", THE, 2, 'opacity=".3"') + net("the", THE) + nguoi(1),
    fill: vach(2) + khoet(den("dau", DAU) + den("vai", VAI), mang("the", THET)),
    "fill-duo": mang("the", THET, 2, 'opacity=".4"') + nguoi(1) + vach(1),
  },
};
