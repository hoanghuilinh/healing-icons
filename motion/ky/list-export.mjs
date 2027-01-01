import { spec, net, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dayNoi, veDay } from "./connected-dots.mjs";
import { nhe } from "./download-2.mjs";
// Ray chữ L là một nét liền từ đầu cột tới mũi tên, dư VUON đơn vị phía mũi và bớt bằng `d`. Hai dòng là hàng xếp trên kệ: dòng dưới rơi xuống ray bị chở vào mũi tên, dòng trên tụt xuống thế chỗ, cột nhả một dòng mới ở hàng trên.
// Dòng mới lúc chưa ló ra vẫn dài 0,15: dài 0 thì dayNoi không biết hướng, dòng ló ra bị chéo.
// Cuối lượt dòng nào cũng đứng đúng chỗ một dòng lúc nghỉ nên đổi về hình gốc không thấy gì.
const Y1 = 5.6667, Y2 = 10.3333, YR = 18.3333, TRAI = 9, PHAI = 17.6667, COT = 3.6667, MUI = 20.3333, VUON = 9, DAI = 12.6667 + 4.1888 + 14, L = DAI + VUON + 4.5, O = "12 12", NHO = 0.9, CHAM = MUI - NHO - 2 * Math.SQRT2, TAN = MUI - NHO; // CHAM: đầu dòng vừa chạm mép cánh; TAN: nằm trọn dưới cánh
/** mui: mũi tên vọt ra; lun: ray lún. Ba dòng (d1 hàng trên, d2 hàng dưới, d3 dòng mới), mỗi dòng { ya, yb: hai đầu rơi xuống bao nhiêu; a, b: hai đầu dời ngang }; cho: [lúc dòng dưới chạm ray, lúc đầu dòng chạm cánh mũi tên, lúc chui hết vào dưới cánh], `mui` chỉ được vọt từ mốc thứ hai; moi: lúc dòng mới ló ra. */
export const bangChuyen = (dur, { mui, lun, d1, d2, d3, cho: [C1, CH, C2], moi }) => {
  const f = (m) => (m ? doc("tx", m, dur) : () => 0), M = f(mui), N = f(lun), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2];
  const dong = (y, k, sua = (t, p) => p) => { const [ya, yb, a, b] = ["ya", "yb", "a", "b"].map((n) => f(k[n])); return dayNoi(dur, [TRAI, y], [PHAI, y], (t) => sua(t, [TRAI + a(t), y + ya(t)], 0), (t) => sua(t, [PHAI + b(t), y + yb(t)], 1)); };
  // Dòng dưới nằm cưỡi trên ray (tim cao hơn NHO nên thấy cục gồ), lún theo ray, trôi nguyên cả dòng tới khi đầu nó chạm cánh mũi tên lúc CH, rồi lún dần vào dưới cánh và bị mũi tên mang đi.
  const A0 = TRAI + f(d2.a)(C1), B0 = PHAI + f(d2.b)(C1), di = CHAM + M(CH) - B0, lan = (u) => u * u * (3 - 2 * u), toi = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const tren = (t, p, i) => {
    if (t < C1) return p;
    const y = YR - NHO + N(t), x0 = i ? B0 : A0;
    if (t < CH) return [x0 + di * toi(t, C1, CH) ** 1.3, y];
    const k = lan(toi(t, CH, C2)), x = x0 + di - M(CH);
    return [M(t) + x + (TAN - (i ? 0 : 0.2) - x) * (i ? Math.min(1, 1.6 * k) : k), y];
  };
  return nhe({
    yen: { o: O, op: op.yen }, ray: { ...khung(dur, O, undefined, (t) => ({ ty: N(t), d: (1 - (DAI + M(t)) / L) / 1.01 }), DOI), op: op.dong }, dau: { ...khung(dur, O, undefined, (t) => ({ tx: M(t), ty: N(t) }), DOI), op: op.dong },
    d1: dong(Y1, d1), d2: { ...dong(Y2, d2, tren), op: `0L 0, 1L 1, ${C2}L 1, ${C2 + 1}L 0` }, d3: { ...dong(Y1, d3), op: `0L 0, ${moi}L 0, ${moi + 1}L 1, ${dur - 3}L 1, ${dur - 2}L 0` },
  });
};
const COTD = "M3.6667 3V15.6667C3.6667 17.1395 4.8606 18.3333 6.3333 18.3333H", DAU = "M16.6667 14.6667L20.3333 18.3333L16.6667 22";
const ray = (c) => net("yen", `${COTD}20.3333${DAU}`, c) + net("ray", `${COTD}${(MUI + VUON).toFixed(4)}v1.5v-3`, c, AN) + net("dau", DAU, c, AN);
const dong = (c) => net("yen", `M${TRAI} ${Y1}H${PHAI}M${TRAI} ${Y2}H${PHAI}`, c) + [["d1", Y1], ["d2", Y2], ["d3", Y1]].map(([n, y]) => veDay(n, [TRAI, y], [PHAI, y], c)).join("");
const DUR = 960;
export default {
  y: "Băng chuyền xuất hàng: hai dòng co lại, dòng dưới rơi xuống ray bị cuốn vào đầu mũi tên làm mũi tên vọt ra, dòng trên tụt xuống hàng dưới, cột nhả một dòng mới vào hàng trên, mũi tên trôi về",
  spec: spec(DUR, bangChuyen(DUR, {
    cho: [290, 355, 430], moi: 430, mui: "70L 0, 190S -.7, 355L -.7, 455O 2.4, 535L 2.4, 740G -.35, 880G 0", lun: "288L 0, 340O .75, 470S -.25, 610S 0",
    d2: { ya: "150S -.6, 172L -.6, 240F 1.9, 283L 7.1, 960L 7.1", yb: "150S -.6, 178L -.6, 247F 1.9, 291L 7.1, 960L 7.1", a: "150S -1.9, 960L -1.9", b: "150S -4.9, 960L -4.9" },
    d1: { ya: "155S -.6, 325L -.6, 440F 4.9, 525S 4.3, 615S 4.6667, 960L 4.6667", yb: "155S -.6, 339L -.6, 453F 5, 538S 4.2, 631S 4.6667, 960L 4.6667", a: "150S -1, 325L -1, 580G 0", b: "150S -2.4, 325L -2.4, 580G 0" },
    d3: { a: `0L ${COT - TRAI}, 485L ${COT - TRAI}, 620O .9, 755G -.2, 875G 0`, b: `0L ${COT - PHAI + 0.15}, 430L ${COT - PHAI + 0.15}, 575O 1.7, 610L 1.7, 755G -.3, 875G 0` },
  }), { tron: true }),
  ve: { outline: ray(1) + dong(2), "outline-duo": ray(1) + dong(1), fill: ray(1) + dong(2), "fill-duo": mo(0.4, ray(2)) + dong(1) },
};
