import { spec, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { veGhim, hoGhim, camGhim } from "./user-pin.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const TO = "m9.5,13.5c0-2.7568,2.2432-5,5-5,.7118,0,1.3864.1545,2,.4238v-3.4238H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h6.1942c-.5432-.8276-.9442-1.8289-.9442-3Z";
const DUR = 900, T = 350, X = 14.5, Y = 17.25, DO = 180 / Math.PI;
// Mũi ghim và mép phải chạm 18: lúc động giữ lùi vào 0,12, chỉ hai đầu lượt mới về đúng chỗ.
const G0 = camGhim(DUR, X, Y, T, { cao: 1.6 }), GT = Object.fromEntries(["r", "sx", "sy", "tx", "ty"].map((k) => [k, track(k, G0[k], DUR)]));
const ghim = (t) => { const v = Object.fromEntries(Object.keys(GT).map((k) => [k, tai(GT[k], t)])), yen = t < 0.5 || t > DUR - 0.8; return { ...v, tx: yen ? 0 : v.tx, ty: v.ty - (yen ? 0 : 0.12) }; };
// Ghim cắm giữ chặt góc dưới phải: tờ lịch rung quanh đúng mũi ghim, đầu trên lắc ngang kéo hai khoen nghiêng theo.
const R = track("r", `${T}L 0, ${T + 75}O 2.8, ${T + 95}L 2.8, ${T + 215}S -2.2, ${T + 335}S 1, ${T + 440}S 0`, DUR);
const quanh = (t) => { const a = tai(R, t) / DO, dx = 9 - X, dy = 3.25 - Y; return { goc: a * DO, ngang: dx * Math.cos(a) - dy * Math.sin(a) - dx, xuong: dx * Math.sin(a) + dy * Math.cos(a) - dy }; };
// Ba lỗ khoét nằm đều giữa chỗ khuyết sẵn của tờ lịch và ghim, để mép tờ lịch liền một đường lúc ghim nhấc lên hay lún xuống; càng gần ghim càng rộng bằng khoảng hở của ghim.
const giua = (f) => khung(DUR, `${X} ${Y}`, undefined, (t) => {
  const g = ghim(t), r = tai(R, t), e = 0.034 * f * Math.min(1, Math.hypot(g.tx, g.ty, 3 * (g.sy - 1)) / 0.6);
  return { r: r + (g.r - r) * f, tx: g.tx * f, ty: g.ty * f + 3.763 * e, sx: (1 + (g.sx - 1) * f) * (1 + e), sy: (1 + (g.sy - 1) * f) * (1 + e) };
}, [1, T, DUR - 1.4, DUR - 0.7]);
const chu = (k) => Array.from({ length: DUR / 10 + 1 }, (_, i) => `${i * 10}L ${quanh(i * 10)[k].toFixed(4)}`).join(", ");
export default {
  y: "Ghim nhấc lên ngả ra rồi cắm phập vào góc lịch, góc bị ghim giữ chặt nên cả tờ lịch rung lắc quanh mũi ghim, hai khoen nghiêng theo rồi tắt dần",
  spec: spec(DUR, {
    ghim: khung(DUR, `${X} ${Y}`, undefined, ghim, [1, T, DUR - 1.4, DUR - 0.7]),
    noi1: giua(0.25), noi2: giua(0.5), noi3: giua(0.75),
    ...treo(DUR, { goc: chu("goc"), ngang: chu("ngang"), xuong: chu("xuong") }),
  }, { tron: true }),
  ve: lich({ day: 9.2, to: TO, ho: hoGhim(X, Y, "ghim", 0.1) + ["noi1", "noi2", "noi3"].map((p) => hoGhim(X, Y, p, 0.14)).join("") }, (c, s) => veGhim(X, /fill/.test(s) ? Y + 0.0132 : Y, c, s)),
};
