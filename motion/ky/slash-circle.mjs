import { spec, net, mang, mo, khoet, den, AN, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { yenDong } from "./chats.mjs";
const R = 9.6667, NUA = 16, GOC = "0L -45", n4 = (v) => +v.toFixed(4);
const tron = (r, k = n4(r * 0.5523)) => `M12 ${n4(12 - r)}c${k} 0 ${r} ${n4(r - k)} ${r} ${r}s-${n4(r - k)} ${r}-${r} ${r}-${r}-${n4(r - k)}-${r}-${r}S${n4(12 - k)} ${n4(12 - r)} 12 ${n4(12 - r)}Z`;
/** Vạch chéo dài ra chống hai đầu vào lòng vòng tròn, căng vòng thành bầu dục chéo.
 * nua: dãy mốc thêm vào nửa chiều dài vạch (lúc nghỉ 4,2426); vong: dãy mốc thêm vào bán trục dọc theo vạch khi vạch chưa chạm. Vạch tới sát viền (tim vạch cách tim nét vòng `cham`) thì vòng bị đẩy đúng theo đầu vạch. Diện tích vòng giữ gần như cũ.
 * Hai mép vòng (ngoai, trong) co giãn riêng quanh trục chéo nên nét luôn dày 2. */
export const chong = (dur, nua, vong, cham = 1.35, be = 1) => {
  const N = track("tx", nua, dur), V = track("tx", vong, dur), op = yenDong(dur), h = (t) => 3 * Math.SQRT2 + tai(N, t);
  const a = (t) => Math.max(R + tai(V, t), h(t) + cham), b = (t) => R * (R / a(t)) ** be;
  const hinh = (e) => khung(dur, "12 12", "truc", (t) => ({ sx: (a(t) + e) / (R + e), sy: (b(t) + e) / (R + e) }));
  const dich = (t) => (h(t) - NUA) * Math.SQRT1_2;
  return spec(dur, {
    truc: { o: "12 12", r: GOC }, ngoai: { ...hinh(1), op: op.dong }, ruot: { ...hinh(0), op: op.dong }, trong: hinh(-1),
    vach: { ...khung(dur, "12 12", undefined, (t) => ({ tx: dich(t), ty: -dich(t), d: (1 - h(t) / NUA) / 1.01 })), op: op.dong }, yen: { o: "12 12", op: op.yen },
  }, { tron: true });
};
const VONG = "m12 21.6667c5.3388 0 9.6667-4.328 9.6667-9.6667S17.3388 2.3333 12 2.3333 2.3333 6.6613 2.3333 12s4.3279 9.6667 9.6667 9.6667Z", VACH = "M15 9L9 15", CH = n4(NUA * Math.SQRT1_2);
const DAI = `M${n4(12 + CH)} ${n4(12 - CH)}L${n4(12 - CH)} ${n4(12 + CH)}`;
const DIA = "m12 1.3333C6.1185 1.3333 1.3333 6.1185 1.3333 12s4.7852 10.6667 10.6667 10.6667 10.6667-4.7852 10.6667-10.6667S17.8815 1.3333 12 1.3333Z";
const nd = (p, d, them = "") => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}" ${them}/>`;
const vach = (c) => net("yen", VACH, c) + net("vach", DAI, c, AN), vien = net("yen", VONG) + khoet(den("trong", tron(n4(R - 1))), mang("ngoai", tron(n4(R + 1)), 1, AN));
export default {
  y: "Vạch chéo co ngắn lấy đà rồi vươn dài ra hai đầu, chống vào lòng vòng tròn căng nó thành bầu dục chéo, vạch rút về thì vòng bật dẹt theo chiều kia rồi tròn lại",
  spec: chong(880, "140O -1.9, 175L -1.9, 385O 7, 440L 7, 600G -.9, 760G 0", "140O -.5, 175L -.5, 300G 0, 440L 0, 590O -1.2, 720G .4, 830G 0"),
  ve: {
    outline: vien + vach(2),
    "outline-duo": mo(0.3, mang("yen", VONG, 2), mang("ruot", tron(R), 2, AN)) + vien + vach(1),
    fill: khoet(nd("yen", VACH) + nd("vach", DAI, AN), mang("yen", DIA) + mang("ngoai", tron(n4(R + 1)), 1, AN)),
    "fill-duo": mo(0.4, mang("yen", DIA, 2), mang("ngoai", tron(n4(R + 1)), 2, AN)) + vach(1),
  },
};
