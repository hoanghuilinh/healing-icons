import { spec, net, mang, khoet, track, AN } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
const O = "M17.6667 3.6667H6.3333C4.86 3.6667 3.6667 4.8667 3.6667 6.3333V17.6667C3.6667 19.1333 4.86 20.3333 6.3333 20.3333H17.6667C19.14 20.3333 20.3333 19.1333 20.3333 17.6667V6.3333C20.3333 4.8667 19.14 3.6667 17.6667 3.6667Z";
const OF = "M17.6667 2.6667H6.3333C4.3112 2.6667 2.6667 4.3112 2.6667 6.3333V17.6667C2.6667 19.6888 4.3112 21.3333 6.3333 21.3333H17.6667C19.6888 21.3333 21.3333 19.6888 21.3333 17.6667V6.3333C21.3333 4.3112 19.6888 2.6667 17.6667 2.6667Z";
const SO = "M12.3333 16.3333V7.6667S11.3402 9.4123 9.2337 9.816", TAY = "M12.3333 7.6667S11.3402 9.4123 9.2337 9.816";
// Mỗi con số gồm thân (vẽ từ chân lên, dài ngắn theo d) và nét hất (vẽ từ ngọn ra). Cuộn tới mép cửa sổ thì nét thu lại ở trần hay mọc lên từ sàn, không bị cắt ngang nên đầu nét lúc nào cũng tròn.
// Khúc ngang ở cuối thân không bao giờ vẽ tới, chỉ để nới khung bao.
const THAN = "M12.3333 16.3333V4.5H14.3333H10.3333", DAI = 17.8333, TRAN = 6.6, SAN = 17.4, BUOC = 12.4, CO = [0, 1, 2];
/** Số lăn như đồng hồ số. lan: số vòng số đã lăn qua (âm là lùi lại), dừng ở số nguyên `so`, tối đa 2; ca: cả ô. */
export const lanSo = (dur, { lan, so, ca }) => {
  const T = track("tx", lan, dur), op = yenDong(dur), kep = (x) => Math.min(1, Math.max(0, x)), n4 = (x) => Math.max(0, x);
  const vi = (k, t) => { const s = (k - tai(T, t)) * BUOC, chan = Math.min(SAN, 16.3333 + s), ngon = Math.max(TRAN, 7.6667 + s); return { chan, ngon, dai: chan - ngon, tay: kep((chan === SAN ? (SAN - ngon) / 3.4 : 1) * (1 - n4(TRAN - 7.6667 - s) / 7)) }; };
  // Hiện và tắt dứt khoát trong 1 ms, không mờ dần.
  const hien = (f, k) => { const m = ["0L 0"]; let cu = 0; for (let t = 1; t <= dur - 2; t++) { const x = t < dur - 2 && f(vi(k, t)) ? 1 : 0; if (x !== cu) { if (t > 1) m.push(`${t - 1}L ${cu}`); m.push(`${t}L ${x}`); cu = x; } } return m.join(", "); };
  const bp = CO.flatMap((k) => {
    if (k > so) return [[`n${k}`, { o: "12 12", op: "0L 0" }], [`h${k}`, { o: "12 12", op: "0L 0" }]];
    const P = khung(dur, "12 12", undefined, (t) => { const v = vi(k, t); return { ty: v.chan - 16.3333, d: (1 - n4(v.dai) / DAI) / 1.01, }; });
    const Q = khung(dur, "12 12", undefined, (t) => { const v = vi(k, t); return { ty: v.ngon - 7.6667, d: (1 - v.tay) / 1.01 }; });
    return [[`n${k}`, { ...P, op: hien((v) => v.dai > 0.8, k) }], [`h${k}`, { ...Q, op: hien((v) => v.dai > 0.8 && v.tay > 0.04, k) }]];
  });
  return spec(dur, { root: ca, yen: { o: "12 12", op: op.yen }, ...Object.fromEntries(bp) }, { tron: true });
};
const so = (f) => f("yen", SO) + CO.map((k) => f(`n${k}`, THAN, AN) + f(`h${k}`, TAY, AN)).join("");
export default {
  y: "Số 1 nhích xuống lấy đà rồi cuộn vọt lên chui vào trần như đồng hồ số, số 1 kế tiếp mọc từ sàn lên thay, khớp nấc cái cạch làm cả ô giật nảy lên rồi yên",
  spec: lanSo(860, {
    so: 1, lan: "150S -.085, 180L -.085, 430S 1.07, 550G .975, 690G 1",
    ca: { o: "12 21.3333", ty: "150S .7, 180L .7, 395S .9, 505O -2.1, 665S .5, 800S 0", r: "180L 0, 400L 0, 505O -4, 665S 1, 800S 0" },
  }),
  ve: {
    outline: so((n, d, a) => net(n, d, 2, a)) + net("o", O),
    "outline-duo": mang("o", O, 2, 'opacity=".3"') + so((n, d, a) => net(n, d, 1, a)) + net("o", O),
    fill: khoet(so((n, d, a) => netDen(n, d, 2, a)), mang("o", OF)),
    "fill-duo": mang("o", OF, 2, 'opacity=".4"') + so((n, d, a) => net(n, d, 1, a)),
  },
};
