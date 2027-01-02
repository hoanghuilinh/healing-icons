import { spec, doc } from "./_td.mjs";
import { net, mo } from "../ky/_dung.mjs";
import goc from "../ky/droplet.mjs";
import { dangNe } from "../ky/merge.mjs";
import { lopDang } from "../ky/import.mjs";
// Viền là một đường vẽ lại theo từng dáng nên bẹp dài mấy nét vẫn dày 2. Dáng tính từ đáy giọt lên: nửa bề ngang w, bụng cao b, chóp cao c; root đưa đáy lên xuống.
const DUR = 1080, W = 7.3333, B = 7.356, C = 11.9774, DAY = 21.6667, n3 = (x) => +x.toFixed(2);
const RONG = "110S .7, 300S .4, 450S -.7, 590S -1.1, 640L 1.4, 715O 3.9, 742S 3.8, 890S -.5, 1005S 0";
const BUNG = "110S -.8, 300S -.2, 450S .5, 590S .6, 640L -1.4, 715O -2.7, 742S -2.6, 890S .4, 1005S 0";
const CHOP = "110S -1.8, 300S -1, 450S 1.8, 590S 2.2, 650L -1.5, 728O -4, 752S -3.9, 905S .9, 1025S 0";
const DI = "110S .1, 300S -4.7, 450S -2.7, 592F 2.6, 742L 2.6, 900S -.5, 1025S 0";
const giot = ([w0, b0, c0]) => {
  const w = W + w0, b = B + b0, c = C + c0, m = DAY - b, t = m - c, ben = (k) => [n3(12 + k * w * 0.43946), n3(12 + k * w), n3(12 + k * w * 0.55237)], [p, q, r] = ben(1), [p2, q2, r2] = ben(-1);
  const y1 = n3(t + c * 0.33396), y2 = n3(t + c * 0.53345), y3 = n3(m + b * 0.55228);
  return `M12 ${n3(t)}C${p} ${y1} ${q} ${y2} ${q} ${n3(m)}C${q} ${y3} ${r} ${DAY} 12 ${DAY}C${r2} ${DAY} ${q2} ${y3} ${q2} ${n3(m)}C${q2} ${y2} ${p2} ${y1} 12 ${n3(t)}Z`;
};
const [fw, fb, fc] = [RONG, BUNG, CHOP].map((m) => doc("tx", m, DUR));
const P = dangNe(DUR, "v", (t) => [fw(t), fb(t), fc(t)], [0.2, 0.2, 0.3]);
// Bản tô không có nét nên co giãn thẳng hai nửa hình gốc, cùng mốc với dáng của viền.
const doi = (moc, f) => moc.replace(/(-?[\d.]+)(,|$)/g, (_, v, c) => +f(+v).toFixed(3) + c), sx = doi(RONG, (v) => 1 + v / (W + 1));
const vien = lopDang(P, giot, "net", 1);
export default {
  y: "Giọt nước nhún xuống rồi búng vọt lên đọng ngoài nóc khung, trĩu dài ra, rơi mỗi lúc một nhanh và bẹp toè xuống dưới đáy khung, bụng dềnh ra hai bên, rồi co lại thành giọt tròn",
  spec: spec(DUR, {
    root: { o: "12 21.6667", ty: DI },
    ...P.bp,
    bung: { o: "12 22.6667", sx, sy: doi(BUNG, (v) => 1 + v / (B + 1)) },
    chop: { o: "12 14.3107", sx, sy: doi(CHOP, (v) => 1 + v / (C + 1)), ty: doi(BUNG, (v) => -v) },
    sang: { o: "12 14.3107", ty: "110S .6, 300S .2, 450S -.4, 590S -.6, 715S 1.2, 742S 1.2, 890S -.3, 1005S 0", tx: "590S 0, 715S -1.9, 742S -1.9, 890S .2, 1005S 0", r: "110S -6, 300S 10, 450S 0, 590S 10, 715S -30, 742S -30, 905S 7, 1030S 0", s: "590S 1, 715S .86, 742S .86, 890S 1" },
  }, { tron: true }),
  ve: {
    outline: vien + net("sang", "M12 17.6667C10.1621 17.6667 8.6667 16.1615 8.6667 14.3112", 2),
    "outline-duo": mo(0.3, lopDang(P, giot, "mang", 2)) + vien + net("sang", "M12 17.6667C10.1621 17.6667 8.6667 16.1615 8.6667 14.3112"),
    fill: goc.ve.fill,
    "fill-duo": goc.ve["fill-duo"],
  },
};
