import { spec, net, mang, mo, khoet, track, AN } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
// Mép dưới bị hất lên: mép trên và hai góc trên đứng yên ở chỗ dán, mép dưới và hai góc dưới trượt lên, hai cạnh bên ngắn lại, nên nét viền không bị bẹp.
/** hat: quãng mép dưới nhấc lên (âm, tối đa 5,2), rời chỗ lúc a và về hẳn lúc b; ngoài quãng đó là hình gốc liền. lech: hai dòng chữ dạt ngang. */
export const hatGiay = (dur, hat, lech, a, b) => {
  const H = track("ty", hat, dur), X = track("tx", lech, dur), o = "12 3.6667", up = "than", op = `0L 0, ${a}L 0, ${a + 1}L 1, ${b}L 1, ${b + 1}L 0`;
  const dong = (ti, tre) => khung(dur, o, up, (t) => (t >= dur ? { tx: 0, ty: 0 } : { tx: tai(X, Math.max(0, t - tre)), ty: ti * tai(H, Math.max(0, t - tre)) }));
  return {
    goc: { o, up, op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, yenf: { o, up, op: `0L 0, 1L 1, ${a}L 1, ${a + 1}L 0, ${b}L 0, ${b + 1}L 1, ${dur - 3}L 1, ${dur - 2}L 0` },
    yen: { o, up, op: `0L 1, ${a}L 1, ${a + 1}L 0, ${b}L 0, ${b + 1}L 1` }, tren: { o, up, op }, duoi: { o, up, ty: hat, op },
    canh: { ...khung(dur, "12 6.1", up, (t) => ({ sy: 1 + tai(H, t) / 11.8 }), [a, a + 1, a + 4, a + 8, b, b + 1]), op }, d1: dong(0.37, 10), d2: dong(0.63, 20),
  };
};
const CHU = [["d1", "M16 9.6667H8"], ["d2", "M12.3333 14.3333H8"]], chu = (f) => CHU.map(([n, d]) => f(n, d)).join("");
const VIEN = "m20.3333 17.6667c0 1.4728-1.1939 2.6667-2.6667 2.6667H6.3333c-1.4728 0-2.6667-1.1939-2.6667-2.6667V6.3333c0-1.4728 1.1939-2.6667 2.6667-2.6667h11.3333c1.4728 0 2.6667 1.1939 2.6667 2.6667v11.3333Z";
// Lúc động: các khúc cắt đầu phẳng, chỉ chồng nhau .4 để chỗ nối không thành chấm đậm.
const khuc = (n, d) => net(n, d, 1, AN + ' style="stroke-linecap:butt"');
const NET = net("yen", VIEN) + khuc("tren", "M3.6667 6.5V6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667H17.6667a2.6667 2.6667 0 0 1 2.6667 2.6667V6.5") + khuc("canh", "M3.6667 6.1V17.9M20.3333 6.1V17.9") + khuc("duoi", "M20.3333 17.5V17.6667a2.6667 2.6667 0 0 1-2.6667 2.6667H6.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V17.5");
/** Mảng tờ giấy: x là mép trái, r là bo góc; hai tấm lót lùi vào trong che các chỗ nối. */
const giay = (x, r, c) => {
  const y = 24 - x, t = x + r, v = y - r, m = (n, d) => mang(n, d, c, AN);
  return m("tren", `M${x} 6.5V${t}A${r} ${r} 0 0 1 ${t} ${x}H${v}A${r} ${r} 0 0 1 ${y} ${t}V6.5z`) + m("canh", `M${x} 6.1H${y}V17.9H${x}z`) + m("duoi", `M${y} 17.5V${v}A${r} ${r} 0 0 1 ${v} ${y}H${t}A${r} ${r} 0 0 1 ${x} ${v}V17.5z`) + m("tren", `M${x + 1} 5H${y - 1}V10.5H${x + 1}z`) + m("duoi", `M${x + 1} 12H${y - 1}V19H${x + 1}z`);
};
const DAC = "M6.3333 2.6667H17.6667A3.6667 3.6667 0 0 1 21.3333 6.3333V17.6667A3.6667 3.6667 0 0 1 17.6667 21.3333H6.3333A3.6667 3.6667 0 0 1 2.6667 17.6667V6.3333A3.6667 3.6667 0 0 1 6.3333 2.6667z";
// Bản Fill lúc nghỉ: đúng path gốc, không qua mặt nạ.
const GOC = "m17.6667 2.6667H6.3333c-2.0221 0-3.6667 1.6445-3.6667 3.6667v11.3333c0 2.0221 1.6445 3.6667 3.6667 3.6667h11.3333c2.0221 0 3.6667-1.6445 3.6667-3.6667V6.3333c0-2.0221-1.6445-3.6667-3.6667-3.6667Zm-5.3333 12.6667h-4.3333c-.5521 0-1-.4479-1-1s.4479-1 1-1h4.3333c.5521 0 1 .4479 1 1s-.4479 1-1 1Zm3.6667-4.6667h-8c-.5521 0-1-.4479-1-1s.4479-1 1-1h8c.5521 0 1 .4479 1 1s-.4479 1-1 1Z";
const DUR = 1000;
export default {
  y: "Tờ giấy dán ở mép trên trĩu xuống, bị gió hất tung mép dưới lên và nghiêng đi, rồi rủ xuống đu qua lại, hai dòng chữ trôi theo trễ hơn",
  // Mép dưới rủ xuống hết trước rồi tờ giấy mới đu qua phía bên kia.
  spec: spec(DUR, {
    than: { o: "12 3.6667", r: "140O 3, 380O -10, 450L -9.8, 690G 5, 840G -1.6, 960G 0" },
    ...hatGiay(DUR, "140L 0, 380O -5, 420L -4.95, 560G 0", "140O -.4, 380O 1, 440L .9, 690G -.7, 840G .3, 950G 0", 140, 560),
  }, { tron: true }),
  ve: {
    outline: NET + chu((n, d) => net(n, d, 2)),
    "outline-duo": mo(0.3, mang("yen", VIEN, 2), giay(3.6667, 2.6667, 2)) + NET + chu((n, d) => net(n, d)),
    fill: mang("goc", GOC) + khoet(chu((n, d) => netDen(n, d)), mang("yenf", DAC, 1, AN) + giay(2.6667, 3.6667, 1)),
    "fill-duo": mo(0.4, mang("yen", DAC, 2), giay(2.6667, 3.6667, 2)) + chu((n, d) => net(n, d)),
  },
};
