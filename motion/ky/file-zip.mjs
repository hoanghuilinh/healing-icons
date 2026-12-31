import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { gap, khung, tai, netGoc, nenDuo, trangTo, trangDuo } from "./file.mjs";
const VIEN = "M3.6667 19V5c0-1.4733 1.1933-2.6667 2.6667-2.6667h7.448c.3533 0 .6933.14.9427.3907l5.2187 5.2187c.2507.2507.3907.5893.3907.9427v10.1147c0 1.4733-1.1933 2.6667-2.6667 2.6667H6.3333c-1.4733 0-2.6667-1.1933-2.6667-2.6667Z";
const KHOA = "M9.3333 13C10.2533 13 11 13.7467 11 14.6667V17.6667H7.6667V14.6667C7.6667 13.7467 8.4133 13 9.3333 13Z", KHOAT = "M11.3333 17.3333C11.3333 17.7013 11.0347 18 10.6667 18H8C7.632 18 7.3333 17.7013 7.3333 17.3333V14.6667C7.3333 13.564 8.2307 12.6667 9.3333 12.6667S11.3333 13.564 11.3333 14.6667Z", KHOAD = "M9.3333 14C10.4373 14 11.3333 14.8533 11.3333 15.9048V18.6667H7.3333V15.9048C7.3333 14.8533 8.2293 14 9.3333 14Z";
const o = (x, y, w, h) => `M${x} ${y}h${w}v${h}h-${w}z`, rang = (f, ds, ten = "z") => ds.map((d, i) => f(`${ten}${i + 1}`, d)).join("");
// Răng đầu của hai bản Outline chui dưới viền trang 0,8 để không hở sọc.
const R = [o(6.6667, 2.5333, 2.6667, 2.8), o(9.3333, 5.3333, 2.6667, 2), o(6.6667, 7.3333, 2.6667, 2), o(9.3333, 9.3333, 2.6667, 2)], RT = [o(7, 3.3333, 2.3333, 2), o(9.3333, 5.3333, 2.3333, 2), o(7, 7.3333, 2.3333, 2), o(9.3333, 9.3333, 2.3333, 2)], RD = [o(6.6667, 1.3333, 2.6667, 2.6667), o(9.3333, 4, 2.6667, 2.6667), o(6.6667, 6.6667, 2.6667, 2.6667), o(9.3333, 9.3333, 2.6667, 2.6667)];
// Khoá kéo chạy lên thì nuốt răng: răng bị cắt phẳng ở y (theo khoá), cách đỉnh khoá một khe nhỏ hơn khe lúc nghỉ một chút.
const nuot = (y, mau = "#000") => `<path data-part="cat" fill="${mau}" d="M4.5 ${y}H13.9V${y + 9}H4.5z"/>`;
/** Bốn răng tách ra hai bên lần lượt từ trên xuống rồi cài lại: tu là lúc răng đầu tách, cach là khoảng cách giữa hai răng, x là quãng tách của từng răng (âm là sang trái), giu là lúc cài lại kể từ khi tách. */
export const tachRang = ({ tu, cach, x: X, giu = 190 }) => Object.fromEntries([0, 1, 2, 3].map((i) => { const a = tu + cach * i, x = X[i]; return [`z${i + 1}`, { o: "9.3333 7.3333", up: "than", tx: `${a}L 0, ${a + 85}O ${x}, ${a + giu - 60}L ${x}, ${a + giu + 70}G ${(-x * 0.12).toFixed(2)}, ${a + giu + 160}G 0` }]; }));
/** Khoá kéo: cat là đường cắt răng, đi theo khoá và nhích lên 0,16 lúc chạy để khe khoá tới răng không hẹp hơn lúc nghỉ. Răng còn dưới 0,5 thì ẩn hẳn (z cho Outline, Outline Duo, Fill; w cho Fill Duo), không để sợi mảnh. */
export const keo = (dur, { khoa, than, rang: X }) => {
  const K = track("ty", khoa.ty, dur), S = track("sy", than.sy, dur), T = than.ty && track("ty", than.ty, dur), nho = (t) => 0.16 * Math.min(1, t / 50, (dur - t) / 50), Z = tachRang(X);
  const op = (day, dinh) => { const c = (t) => day + tai(K, t) - nho(t) - (1.3333 + (dinh - 1.3333) * tai(S, t) + (T ? tai(T, t) : 0)) >= 0.5, m = []; for (let t = 1; t < dur; t++) if (c(t) !== c(t - 1)) m.push(`${t - 1}L ${+c(t - 1)}, ${t}L ${+c(t)}`); return m.length ? { op: `0L 1, ${m.join(", ")}` } : {}; };
  const bo = (ten, day, D) => Object.fromEntries(D.map((d, i) => [`${ten}${i + 1}`, { ...Z[`z${i + 1}`], ...op(day, d) }]));
  return { than, khoa, cat: khung(dur, khoa.o, undefined, (t) => ({ ty: tai(K, t) - nho(t) })), ...bo("z", 11.4, [3.3333, 5.3333, 7.3333, 9.3333]), ...bo("w", 12.9, [1.3333, 4, 6.6667, 9.3333]) };
};
const DUR = 900;
export default {
  y: "Khoá kéo chạy lên nuốt hai răng dưới, tờ giấy dồn ngắn lại, rồi khoá giật mạnh xuống đáy kéo tờ giấy dài ra, các răng bật tách sang hai bên lần lượt từ trên xuống, giấy co về thì răng cài khít lại",
  spec: spec(DUR, {
    ...gap(DUR, "190S 1.12, 270L 1.12, 480O .76, 520L .76, 670G 1.1, 820G 1"),
    ...keo(DUR, {
      than: { o: "12 1.3333", sy: "190S .95, 270L .95, 395F 1, 465O 1.055, 510L 1.055, 660G .985, 800G 1", sx: "190S 1.02, 270L 1.02, 395F 1, 465O .97, 510L .97, 660G 1.01, 800G 1" },
      khoa: { o: "9.3333 13", ty: "190S -4.9, 245L -4.9, 405F 1.8, 465O 2.3, 510L 2.3, 670G -.35, 810G 0" },
      rang: { tu: 300, cach: 45, x: [-0.85, 0.7, -0.85, 0.95] },
    }),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + khoet(nuot(11.4), rang((p, d) => mang(p, d, 2), R), "r") + net("khoa", KHOA, 2),
    "outline-duo": nenDuo(den("khoa", KHOA)) + netGoc(1) + net("than", VIEN) + khoet(nuot(11.4), rang((p, d) => mang(p, d), R), "r") + net("khoa", KHOA),
    fill: trangTo(rang((p, d) => den(p, d), RT) + nuot(11.45, "#fff") + den("khoa", KHOAT)),
    "fill-duo": trangDuo() + khoet(nuot(12.9), rang((p, d) => mang(p, d), RD, "w"), "r") + mang("khoa", KHOAD),
  },
};
