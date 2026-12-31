import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { VACH, KHE, chemNgam, nuaDia, vong } from "./crosshairs-slash.mjs";
const DUR = 900, DAI = 6.2;
/** Bộ phận của crosshairs-2-slash (bản trong khung và bản tự do dùng chung). ngam: tham số của chemNgam; xoay: góc bốn vạch, kết thúc ở 90 (một phần tư vòng nên lại trùng hình,
 * vạch nào dừng ở nửa nào thì đi theo nửa đó); vuon: [lúc bắt đầu, lúc vươn hết, đơn vị vươn vào tâm (tối đa 2,8), đơn vị thụt lại khi bị chém]. */
export const khoaNgam = (dur, ngam, xoay, [t0, t1, vao, thut]) => {
  const { V, C, bp } = chemNgam(dur, { ...ngam, goc: 20.54 }), A = ngam.a + 52;
  // d là phần giấu đi: nét vẽ từ vành vào, dài hơn lúc nghỉ 2,8667.
  const vuon = (nghi, up) => { const an = (k) => +((2.8667 - k) / (nghi + 2.8667) / 1.01).toFixed(4); return { o: "12 12", up, r: xoay, d: `0L ${an(0)}, ${t0}L ${an(0)}, ${t1}O ${an(vao)}, ${A}L ${an(vao)}, ${A + 88}O ${an(-thut)}, ${C + 162}L ${an(-thut)}, ${C + 297}G ${an(0)}`, op: V.op.dong }; };
  return { ...bp, nt: vuon(3.3333, "tren"), nd: vuon(3.3333, "duoi"), ht: vuon(5.3333, "tren"), hd: vuon(5.3333, "duoi"), yt: { o: "12 12", up: "tren", op: V.op.yen } };
};
// Vạch bên trái và bên dưới xoay sang trên và trái: "nt" là hai vạch dừng ở nửa trên. "yt", "yen": bốn vạch lúc nghỉ.
const vach = (c) => [["nt", `M2.3333 12H${2.3333 + DAI}`], ["nt", `M12 21.6667V${21.6667 - DAI}`], ["nd", `M12 2.3333V${2.3333 + DAI}`], ["nd", `M21.6667 12H${21.6667 - DAI}`]].map(([p, d]) => net(p, d, c, AN)).join("")
  + [["yt", "M2.3333 12H5.6667"], ["yt", "M12 2.3333V5.6667"], ["yen", "M12 21.6667V18.3333"], ["yen", "M21.6667 12H18.3333"]].map(([p, d]) => net(p, d, c)).join("");
// Bốn khía ở bản Fill: moc lúc chạy, yen lúc nghỉ.
const khia = (moc, yen) => ["M-1 12H7.2", "M25 12H16.8", "M12 -1V7.2", "M12 25V16.8"].map((d) => netDen(moc, d, 2, AN)).join("") + ["M-1 12H4.3333", "M25 12H19.6667", "M12 -1V4.3333", "M12 25V19.6667"].map((d) => netDen(yen, d)).join("");
export default {
  y: "Vạch rút về góc cho vòng ngắm liền lại, bốn vạch ngắm xoay một phần tư vòng rồi vươn vào tâm khoá mục tiêu, vạch chém phập xuống xẻ đôi, nửa dưới văng ra, bốn vạch thụt lại rồi khớp về",
  spec: spec(DUR, khoaNgam(DUR, { a: 340, b: 435, khoa: [225, 330], co: 0.9, ra: 1.3, xoay: -8 }, "20L 0, 120G -13, 305S 97, 385G 90", [190, 320, 2, 0.5]), { tron: true }),
  ve: {
    outline: vach(2) + vong(9.6667, 1, 20.54) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, mang("tren", nuaDia(9.6667, -1), 2), khoet(KHE, mang("duoi", nuaDia(9.6667, 1), 2), "b")) + vach(1) + vong(9.6667, 1, 20.54) + net("vach", VACH),
    // Bốn khía đi theo cả hai nửa mặt.
    fill: khoet(khia("ht", "yt"), mang("tren", nuaDia(10.6667, -1)), "a") + khoet(KHE + khia("hd", "yen"), mang("duoi", nuaDia(10.6667, 1)), "b") + net("vach", VACH, 2),
    "fill-duo": mo(0.4, mang("tren", nuaDia(10.6667, -1), 2), khoet(KHE, mang("duoi", nuaDia(10.6667, 1), 2), "b")) + vach(1) + net("vach", VACH),
  },
};
