import { spec, net, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gonMoc, gon, nutCua } from "./arrow-trend-down.mjs";
import { mocDoi } from "./arrow-bold-right-from-line.mjs";
import { banLe, khopCua, veKhop } from "./arrow-turn-down-2.mjs";
// Đoạn mũi mềm như vòi nước: bướu sóng chạy từ khúc cua ra tới mũi. Lúc có sóng, mỗi khung hình hiện một nét cong liền vẽ sẵn (NAC nấc), cả bó co giãn theo chiều dài đoạn mũi bằng sx (nét nằm gần ngang nên độ dày không đổi), lật sy để sóng úp xuống; lúc thẳng là một nét thẳng. Mũi theo tiếp tuyến ở đầu vòi.
const NAC = 17, CAO = 2.5, RONG = 20, DO = 180 / Math.PI, so = (n) => +n.toFixed(4), so2 = (n) => +n.toFixed(2);
/** Độ lệch của vòi ở chỗ s (0 tới dai) khi sóng đi được k phần đường (0 tới 1). */
const lech = (s, k, dai) => { const u = (s + RONG / 2 - k * (dai + RONG)) / RONG, x = Math.min(1, s / 10); return k <= 0 || k >= 1 || Math.abs(u) >= 0.5 ? 0 : -CAO * Math.cos(u * Math.PI) ** 2 * x * x * (3 - 2 * x); };
const doc2 = (s, k, dai) => (lech(s + 0.01, k, dai) - lech(s - 0.01, k, dai)) / 0.02, pha = (i) => i / (NAC + 1);
/** song: [{ tu, lat }]: sóng bắt đầu ở khung tu (khung 60 Hz), dài NAC khung; lat: úp xuống (chỉ cho sóng cuối, bắt đầu sau sóng trước ít nhất NAC + 3 khung để bó nét kịp lật lúc đang ẩn). Chỉ dùng cho hình có đoạn mũi nằm ngang sang phải. */
export const voiNuoc = (dur, H, moc, song, tuy) => {
  const o = khopCua(dur, H, moc, tuy), R = banLe(H), D = R.dM, mui = doc("tx", moc.mui, dur), lac = moc.lac ? doc("tx", moc.lac, dur) : () => 0, KH = dur / Math.round(dur * 0.06), moi = (i) => mocDoi(i, dur);
  const bat = (i) => `${moi(i)}L 0, ${so(moi(i) + 0.6)}L 1`, tat = (i) => `${so(moi(i) - 1)}L 1, ${so(moi(i) - 0.4)}L 0`;
  o.voi = gon({ o: R.Q.map(so).join(" "), sx: gonMoc((t) => 1 + mui(t) / D, dur, 0.004, nutCua(moc.mui), 1), sy: song.some((w) => w.lat) ? `0L 1, ${song.flatMap((w, i) => (i && w.lat ? [`${so(moi(song[i - 1].tu + NAC + 1) + 0.7)}L 1, ${so(moi(w.tu + 1) - 0.1)}L -1`] : [])).join(", ")}, ${dur - 150}L -1, ${dur - 50}L 1` : undefined });
  for (let i = 1; i <= NAC; i++) o["v" + i] = { o: R.Q.map(so).join(" "), up: "voi", op: "0L 0, " + song.map((w) => `${bat(w.tu + i)}, ${tat(w.tu + i + 1)}`).join(", ") };
  o.db.op = `0L 0, 1L 1, ${song.map((w) => `${tat(w.tu + 1)}, ${bat(w.tu + NAC + 1)}`).join(", ")}, ${dur - 3}L 1, ${dur - 2}L 0`;
  // Nét cong đổi theo khung, mũi đi liên tục: mũi lấy pha sớm hơn nét một phần tư khung.
  const tai = (f, t) => song.reduce((v, w) => v + (w.lat ? -1 : 1) * f(D, pha(t / KH - w.tu - 0.25), D), 0), nut = [...nutCua(moc.mui), ...song.flatMap((w) => [w.tu * KH, (w.tu + NAC + 1) * KH])];
  const ty = gonMoc((t) => tai(lech, t), dur, 0.015, nut, 0, 3), r = gonMoc((t) => Math.atan(tai(doc2, t) / (1 + mui(t) / D)) * DO + lac(t), dur, 0.25, nut, 0, 2);
  for (const k of ["ca", "cb"]) o[k] = gon({ ...o[k], ty, r });
  return o;
};
export const veVoi = (H, to) => {
  const R = banLe(H), D = R.dM, K = 4, h = D / K;
  const cong = (i) => { const k = pha(i), y = (s) => lech(s, k, D), P = (s, v) => `${so2(s)} ${so2(v)}`; return `M${so(R.Q[0])} ${so(R.Q[1])}c` + Array.from({ length: K }, (_, j) => { const a = j * h, b = a + h, y0 = y(a); return `${P(h / 3, (doc2(a, k, D) * h) / 3)} ${P((2 * h) / 3, y(b) - (doc2(b, k, D) * h) / 3 - y0)} ${P(h, y(b) - y0)}`; }).join(" "); };
  return veKhop(H, to, (c) => Array.from({ length: NAC }, (_, i) => net("v" + (i + 1), cong(i + 1), c, AN).replace(/ stroke-line(cap|join)="round"/g, "")).join(""));
};
export const HINH = { duoi: [3.66667, 5], khop: [3.66667, 13], mui: [20.33333, 13] };
const TO = {
  fill: ["M20 14H6.3333c-2.0227 0-3.6667-1.644-3.6667-3.6667V5c0-.552.448-1 1-1s1 .448 1 1V10.3333c0 .9187.748 1.6667 1.6667 1.6667H20c.552 0 1 .448 1 1s-.448 1-1 1Z", "M14.6667 19.6667c-.256 0-.512-.0973-.7067-.2933-.3907-.3907-.3907-1.024 0-1.4147l4.96-4.96-4.96-4.96c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l5.6667 5.6667c.3907.3907.3907 1.024 0 1.4147l-5.6667 5.6667c-.1947.1947-.4507.2933-.7067.2933Z"],
  duo: ["M20 14H6.3333C4.3107 14 2.6667 12.356 2.6667 10.3333V5C2.6667 4.448 3.1147 4 3.6667 4 4.2187 4 4.6667 4.448 4.6667 5V10.3333C4.6667 11.252 5.4147 12 6.3333 12H20C20.552 12 21 12.448 21 13 21 13.552 20.552 14 20 14Z", "M14.6667 19.6667C14.4107 19.6667 14.1547 19.5693 13.96 19.3733 13.5693 18.9827 13.5693 18.3493 13.96 17.9587L18.92 12.9987 13.96 8.0386C13.5693 7.648 13.5693 7.0146 13.96 6.624 14.3507 6.2333 14.984 6.2333 15.3747 6.624L21.0413 12.2906C21.432 12.6813 21.432 13.3146 21.0413 13.7053L15.3747 19.372C15.18 19.5667 14.924 19.6653 14.668 19.6653L14.6667 19.6667Z"],
};
const DUR = 1050;
export default {
  y: "Nước trong ống: cột nước dâng cao ở đầu ống làm dòng ngang rút ngắn, rồi đổ ập xuống, đáy ống võng theo, nước ngoặt gấp qua khúc cua thành một bướu sóng chạy dọc ra tới mũi, hất mũi lên rồi gục xuống, sóng sánh một cái và phẳng lại",
  spec: spec(DUR, voiNuoc(DUR, HINH, {
    mui: "170S -5, 215L -5, 400S 1, 520S 1.2, 730S -.8, 930S 0", duoi: "170S -3, 200L -3, 310F 2.2, 380O 2.6, 650S -1, 900S 0",
    y: "200L 0, 310F 1.4, 440S -.4, 600S 0",
  }, [{ tu: 16 }]), { tron: true }),
  ve: veVoi(HINH, TO),
};
