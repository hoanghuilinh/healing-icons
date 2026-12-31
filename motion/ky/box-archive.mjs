import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const VACH = "M19.6667 8.3333V17.6667C19.6667 19.14 18.4733 20.3333 17 20.3333H7C5.5267 20.3333 4.3333 19.14 4.3333 17.6667V8.3333", NAP = "M20.3333 3.6667H3.6667C2.9303 3.6667 2.3333 4.2636 2.3333 5V7C2.3333 7.7364 2.9303 8.3333 3.6667 8.3333H20.3333C21.0697 8.3333 21.6667 7.7364 21.6667 7V5C21.6667 4.2636 21.0697 3.6667 20.3333 3.6667Z";
const THANT = "M4.3333 7.4H19.6667A1 1 0 0 1 20.6667 8.4V17.6667A3.6667 3.6667 0 0 1 17 21.3333H7A3.6667 3.6667 0 0 1 3.3333 17.6667V8.4A1 1 0 0 1 4.3333 7.4Z", THAND = "M3.3333 8.3333C3.3333 7.7811 3.7811 7.3333 4.3333 7.3333H19.6667C20.2189 7.3333 20.6667 7.7811 20.6667 8.3333V17.6667C20.6667 19.6923 19.0256 21.3333 17 21.3333H7C4.9744 21.3333 3.3333 19.6923 3.3333 17.6667V8.3333Z";
const NAPD = "M1.3333 5C1.3333 3.7111 2.3786 2.6667 3.6667 2.6667H20.3333C21.6215 2.6667 22.6667 3.7111 22.6667 5V7C22.6667 8.2889 21.6215 9.3333 20.3333 9.3333H3.6667C2.3786 9.3333 1.3333 8.2889 1.3333 7V5Z";
// Bản Fill: khe sáng dưới nắp đi theo nắp, chừa góc bản lề bên trái; mở và tắt trong một khung hình, lúc đậy thì nấp sau nắp.
const nhan = (y) => `M9.3333 ${y}H14.6667`;
export default {
  y: "Thùng nhún xuống, nắp bật mở toang một bên quanh góc trái như nắp rương, nhãn nẩy theo, rồi nắp sập xuống làm thùng bẹp, nhãn bị dồn xuống rồi về",
  spec: spec(900, {
    than: { o: "12 21.3333", ty: "155O 1.2, 200L 1.2, 340O 2.2, 440L 2.2, 555F .9, 625O .9, 760G 0", sy: "155O .92, 200L .92, 330O 1, 540L 1, 612O .86, 740G 1.025, 850G 1", sx: "155O 1.02, 330O 1, 540L 1, 612O 1.04, 740G .995, 850G 1" },
    nap: { o: "3.6667 8.3333", up: "than", r: "200L 0, 355O -12, 425L -12, 550F 0", ty: "200L 0, 355O -1, 425L -1, 550F 0" },
    ho: { o: "3.6667 8.3333", up: "than", r: "200L 0, 355O -12, 425L -12, 550F 0", ty: "200L 0, 217L 1.7, 300O 1.3, 425L 1.3, 500F 1.7, 517L 0" },
    nhan: { o: "12 12.3333", up: "than", ty: "155O .5, 200L .5, 350O -1.1, 440L -1.1, 555F .2, 620O 1.3, 750G -.25, 860G 0" },
  }, { tron: true }),
  ve: {
    outline: net("than", VACH) + net("nap", NAP) + net("nhan", nhan(12.3333), 2),
    "outline-duo": mang("than", VACH, 2, 'opacity=".3"') + net("than", VACH) + net("nap", NAP) + net("nhan", nhan(12.3333)),
    fill: khoet(netDen("nhan", nhan(12.3333)) + den("ho", "M5.8-2H22.6667V8.3333H6.7A.9.9 0 0 1 5.8 7.4333Z"), mang("than", THANT)) + net("nap", NAP),
    "fill-duo": mang("than", THAND, 2, 'opacity=".4"') + mang("nap", NAPD) + net("nhan", nhan(13)),
  },
};
