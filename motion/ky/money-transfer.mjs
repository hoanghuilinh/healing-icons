import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
const tron = (r) => `M${12 - r} 12A${r} ${r} 0 0 1 ${12 + r} 12A${r} ${r} 0 0 1 ${12 - r} 12Z`;
// Hai sợi dây chạy sau đồng tiền: phần nằm dưới đồng tiền bị khoét theo vành nên đầu dây dời bao xa cũng không hở, không lòi.
const DAY = { ta: "M5.6667 2.3333 2.3333 5.6667H13", tb: "M21.6667 5.6667H11", da: "M18.3333 21.6667 21.6667 18.3333H11", db: "M2.3333 18.3333H13" };
/** ten: mũi tên đi ra (âm là rụt vào); duoi: đuôi dây bị cuốn vào sát đồng tiền (âm là thò ra). quay: [bắt đầu, lùi (độ), lúc thả, lúc tới, quá (độ), lúc yên]: đồng tiền quay trọn một vòng ngược chiều kim đồng hồ, tăng tốc nhanh, chạy đều rồi hãm. */
export const rongRoc = (dur, { ten, duoi, quay: [lui, giu, tha, toi, qua, yen] }) => {
  const S = (x) => (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, x)))) / 2, A = 0.16, B = 0.34; // tỉ lệ thời gian tăng tốc, hãm
  const V = 1 / (1 - A / 2 - B / 2), di = (x) => (x < A ? (V * x * x) / (2 * A) : x < 1 - B ? V * (x - A / 2) : 1 - (V * (1 - x) ** 2) / (2 * B));
  const r = (t) => (t < giu ? lui * S(t / giu) : t < tha ? lui : t < toi ? lui + (-360 - qua - lui) * di((t - tha) / (toi - tha)) : -360 - qua * (1 - S((t - toi) / (yen - toi))));
  const am = (m) => m.replace(/ (-?)([\d.]+)(?=,|$)/g, (_, d, v) => ` ${d || v === "0" ? "" : "-"}${v}`), o = "12 12";
  const vach = (c) => net("vach", "M12 9V15", c), day = (c, rr) => khoet(den("lo", tron(rr)), Object.entries(DAY).map(([k, d]) => net(k, d, c)).join(""), "c"), vong = net("tien", tron(7));
  return {
    spec: spec(dur, { ta: { o, tx: am(ten) }, tb: { o, tx: am(duoi) }, da: { o, tx: ten }, db: { o, tx: duoi }, ...nhe({ vach: { o, r: ghi(r, dur) } }) }, { tron: true }),
    ve: {
      outline: day(2, 7) + vong + vach(2), "outline-duo": mang("tien", tron(7), 2, 'opacity=".3"') + day(1, 7) + vong + vach(1),
      fill: day(2, 7) + khoet(`<path data-part="vach" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="M12 9V15"/>`, mang("tien", tron(8)), "v"), "fill-duo": mang("tien", tron(8), 2, 'opacity=".4"') + day(1, 8) + vach(1),
    },
  };
};
export default {
  y: "Đồng tiền là ròng rọc kẹp giữa hai sợi dây: hai mũi tên rụt vào làm đồng tiền vặn ngược, rồi cùng giật phắt ra hai phía, đồng tiền quay tít trọn một vòng theo dây, hai đuôi dây bị cuốn tụt vào, rồi đồng tiền khựng lại nhả đuôi dây ra",
  ...rongRoc(940, {
    ten: "170S -2.8, 200L -2.8, 330G .6, 420O 1.1, 560L 1.1, 740G -.25, 860G 0", duoi: "170S -.9, 200L -.9, 400G 3.6, 540L 3.6, 760G -.25, 880G 0", quay: [40, 170, 195, 590, 14, 800],
  }),
};
