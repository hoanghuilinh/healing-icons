import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { HOP, HOPT } from "./layout-bottom.mjs";
// Ô giữa phía dưới phình ra ba phía: vách dài dạt sang trái (trai), vạch ngang bị đội lên (dau), vách nhỏ dạt sang phải (phai). Vách nào cũng thẳng nên chỉ dời và kéo dài theo chiều dọc nét; đầu tròn bị kéo luôn nằm khuất trong vách nó tì vào.
/** Đổi giá trị của một dãy mốc qua hàm f, giữ nguyên giờ và đường cong. */
const doi = (moc, f) => moc.split(",").map((x) => { const [g, v] = x.trim().split(" "); return `${g} ${+f(+v).toFixed(4)}`; }).join(", ");
const TRAI = "M5.6 2.6667H5C2.978 2.6667 1.3333 4.3112 1.3333 6.3333V17.6667C1.3333 19.6888 2.978 21.3333 5 21.3333H5.6Z", GOC = "M18 21.3333H19C21.0223 21.3333 22.6667 19.6888 22.6667 17.6667V14H18Z";
const TRAI0 = "M5.6 3.6667H5C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V17.6667C2.3333 19.1395 3.5272 20.3333 5 20.3333H5.6Z", GOC0 = "M18 20.3333H19C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V14H18Z";
const o = (x1, x2, y1, y2) => `M${x1} ${y1}H${x2}V${y2}H${x1}Z`;
const vach = (c, dai = 0) => net("dai", `M8.3333 ${3.6667 - dai}V${20.3333 + dai}`, c) + net("ngang", `M8.3333 12H${21.6667 + dai}`, c) + net("nho", `M15.6667 12V${20.3333 + dai}`, c);
// Hai khoang màu phụ: phần góc bo đứng yên, phần còn lại co giãn từ mép nằm khuất trong phần đứng yên. no 0: trong viền, 1: tới mép ngoài.
const phu = (no, x = 8.3333, kt = "kt", xg = 15.6667) => mang("khung", no ? TRAI + GOC : TRAI0 + GOC0, 2) + mang(kt, `M5 ${3.6667 - no}H${x}V${20.3333 + no}H5L3 18V6Z`, 2) + mang("kg", `M${xg} 12H20.3V19.3L18.9 ${20.3333 + no}H${xg}Z`, 2) + mang("kp", o(18.5, 21.6667 + no, 12, 17.6), 2);
/** trai, dau, phai: mốc ba phía bị đẩy. */
export const vuonVai = (dur, { trai, dau, phai, khung: { o: ok = "12 12", ...khung } }) => {
  const up = "khung", len = doi(dau, (v) => -v), cao = (h) => doi(dau, (v) => (h + v) / h), sang = doi(trai, (v) => -v), hep = (w) => doi(trai, (v) => (w - v) / w);
  return {
    spec: spec(dur, {
      khung: { o: ok, ...khung },
      dai: { o: "8.3333 12", up, tx: sang }, ngang: { o: "22.6667 12", up, ty: len, sx: doi(trai, (v) => (15.3333 + v) / 15.3333) }, nho: { o: "15.6667 21.3333", up, tx: phai, sy: cao(10.3333) },
      kt: { o: "5 12", up, sx: hep(3.3333) }, kd: { o: "5 12", up, sx: hep(3) },
      kg: { o: "18.9 21.3333", up, sx: doi(phai, (v) => (3.2333 - v) / 3.2333), sy: cao(9.3333) }, kp: { o: "20 17.6", up, sy: cao(5.6) },
      gt: { o: "14.5 21.3333", up, sx: doi(trai, (v) => (6.5 + v) / 6.5), sy: cao(9.3333) }, gp: { o: "8.8333 21.3333", up, sx: doi(phai, (v) => (6.5 + v) / 6.5), sy: cao(9.3333) },
    }, { tron: true }),
    ve: {
      outline: vach(2) + net("khung", HOP),
      "outline-duo": mo(0.3, phu(0)) + vach(1) + net("khung", HOP),
      fill: khoet(vach(1, 1.5).replace(/currentColor/g, "#000"), mang("khung", HOPT) + phu(1)),
      // 0,25 chồng lên 0,2 ra đúng 0,4. Mép trái của khoang góc giấu dưới ô giữa.
      "fill-duo": mo(0.2, mang("khung", HOPT, 2)) + mo(0.25, phu(1, 8, "kd", 14.5)) + mang("gt", o(8, 14.5, 12, 21.3333)) + mang("gp", o(8.8333, 15.3333, 12, 21.3333)),
    },
  };
};
export default {
  y: "Ngồi ghế giữa vươn vai: ô giữa phía dưới hóp lại, rồi phình đẩy vách bên trái dạt ra, phình đẩy vách nhỏ bên phải dạt ra, rồi phình đội vạch ngang lên cao, choán chỗ một nhịp, rồi thu về, lố một chút rồi yên",
  ...vuonVai(940, {
    trai: "115S -.55, 140L -.55, 245G 2.2, 550L 2.2, 730S -.3, 865S 0", phai: "115S -.55, 237L -.55, 342G 2.2, 550L 2.2, 730S -.3, 865S 0", dau: "115S -.95, 334L -.95, 485G 3.8, 550L 3.8, 730S -.5, 865S 0",
    khung: { tx: "165L 0, 250S -.9, 352S .9, 455S 0", ty: "350L 0, 490S -1.3, 555L -1.3, 715F .4, 835S 0" },
  }),
};
