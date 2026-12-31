import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { netDen, tai } from "./file.mjs";
import { truNgang } from "./map-minus.mjs";
// ---- Dùng chung cho window-minus, window-plus: cửa sổ bốn góc rời, đổi cỡ mà nét, góc bo và hai chấm giữ nguyên ----
const LIEN = "M5 3.6667H19C20.4728 3.6667 21.6667 4.8606 21.6667 6.3333V17.6667C21.6667 19.1395 20.4728 20.3333 19 20.3333H5C3.5272 20.3333 2.3333 19.1395 2.3333 17.6667V6.3333C2.3333 4.8606 3.5272 3.6667 5 3.6667Z";
const TT = "M2.3333 6.4V6.3333C2.3333 4.8606 3.5272 3.6667 5 3.6667H5.0667", TP = "M18.9333 3.6667H19C20.4728 3.6667 21.6667 4.8606 21.6667 6.3333V6.4", DP = "M21.6667 17.6V17.6667C21.6667 19.1395 20.4728 20.3333 19 20.3333H18.9333", DT = "M5.0667 20.3333H5C3.5272 20.3333 2.3333 19.1395 2.3333 17.6667V17.6";
const PHANG = AN + ' style="stroke-linecap:butt"', tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
const NHAY = (t, nay) => `${t}G 1, ${t + 80}O .5, ${t + 190}G ${nay}, ${t + 300}G 1`;
/** Bộ phận của cửa sổ. trai, phai, tren, day: dãy mốc dời của bốn cạnh; n1, n2: lúc chấm trái, chấm phải nháy; nay: chấm nẩy to mấy lần. */
export const boGoc = (dur, { trai, phai, tren, day, n1, n2, nay = 1.2 }) => {
  const [l, r, t, b] = [trai, phai, tren, day].map((m) => { const K = track("tx", m, dur); return (x) => tai(K, x); }), n = Math.round(dur / 10);
  const ghi = (f) => Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((x) => `${+x.toFixed(2)}L ${f(x).toFixed(4)}`).join(", ");
  const op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`, L = ghi(l), R = ghi(r), T = ghi(t), B = ghi(b), goc = (x, y) => ({ o: "12 12", tx: x, ty: y, op });
  const rong = (w) => ghi((x) => 1 + (r(x) - l(x)) / w), cao = (h) => ghi((x) => 1 + (b(x) - t(x)) / h), ngang = (y) => ({ o: "5 12", tx: L, ty: y, sx: rong(14), op }), doc = (x) => ({ o: "12 6.3333", tx: x, ty: T, sy: cao(11.3333), op });
  const c = Object.fromEntries([["c1", 5.6667, 7, n1], ["c2", 9, 7, n2], ["t1", 5.3333, 6.6667, n1], ["t2", 9.3333, 6.6667, n2], ["d1", 5, 6.3333, n1], ["d2", 8.3333, 6.3333, n2]].map(([k, x, y, m]) => [k, { o: `${x} ${y}`, up: "neo", s: NHAY(m, nay) }]));
  return {
    lien: { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, neo: { o: "12 12", tx: L, ty: T },
    tt: goc(L, T), tp: goc(R, T), dp: goc(R, B), dt: goc(L, B), ct: ngang(T), cd: ngang(B), cl: doc(L), cr: doc(R),
    ruot: { o: "2.7 4", tx: L, ty: T, sx: rong(18.6), sy: cao(16), op },
    tamN: { o: "1.3333 6.3333", tx: L, ty: T, sx: rong(21.3333), sy: cao(11.3333), op }, tamD: { o: "5 2.6667", tx: L, ty: T, sx: rong(14), sy: cao(18.6667), op }, ...c,
  };
};
// Mỗi cạnh có thêm một nét lõi mảnh cắm sâu vào hai góc: chỗ nối kín mà mép ngoài không bị đậm.
const CANH = [["ct", "M5 3.6667H19", "M4 3.6667H20"], ["cd", "M5 20.3333H19", "M4 20.3333H20"], ["cl", "M2.3333 6.3333V17.6667", "M2.3333 5.3333V18.6667"], ["cr", "M21.6667 6.3333V17.6667", "M21.6667 5.3333V18.6667"]];
const vien = [["tt", TT], ["tp", TP], ["dp", DP], ["dt", DT]].map(([p, d]) => net(p, d, 1, PHANG)).join("") + CANH.map(([p, d, loi]) => net(p, d, 1, PHANG) + net(p, loi, 1, PHANG).replace('stroke-width="2"', 'stroke-width="1"')).join("");
// Bản tô: bốn đĩa tròn ở góc và hai tấm bắt chéo, chồng nhau dày nên không hở sọc.
const khoi = (c) => [["tt", tron(5, 6.3333, 3.6667)], ["tp", tron(19, 6.3333, 3.6667)], ["dp", tron(19, 17.6667, 3.6667)], ["dt", tron(5, 17.6667, 3.6667)], ["tamN", "M1.3333 6.3333H22.6667V17.6667H1.3333Z"], ["tamD", "M5 2.6667H19V21.3333H5Z"]].map(([p, d]) => mang(p, d, c, AN)).join("");
const KHOI = "M19 2.6667H5c-2.0227 0-3.6667 1.644-3.6667 3.6667V17.6667c0 2.0227 1.644 3.6667 3.6667 3.6667H19c2.0227 0 3.6667-1.644 3.6667-3.6667V6.3333c0-2.0227-1.644-3.6667-3.6667-3.6667Z", CHAM = "m-9.6667 2.6667c.736 0 1.3333.5973 1.3333 1.3333s-.5973 1.3333-1.3333 1.3333-1.3333-.5973-1.3333-1.3333.5973-1.3333 1.3333-1.3333Zm-4 2.6667c-.736 0-1.3333-.5973-1.3333-1.3333s.5973-1.3333 1.3333-1.3333 1.3333.5973 1.3333 1.3333-.5973 1.3333-1.3333 1.3333Z";
/** Bốn style. dau(c): dấu màu c; lo: dấu tô đen trong mặt nạ của Fill lúc động; thung: lỗ dấu trong path Fill gốc lúc nghỉ, nối sau hai lỗ chấm. */
export const veCua = (dau, lo, thung) => {
  const cham = mang("c1", tron(5.6667, 7, 1), 2) + mang("c2", tron(9, 7, 1), 2), cham1 = mang("c1", tron(5.6667, 7, 1)) + mang("c2", tron(9, 7, 1)), khung = net("lien", LIEN) + vien;
  return {
    outline: khung + dau(2) + cham,
    "outline-duo": mo(0.3, mang("lien", LIEN, 2), mang("ruot", "M2.7 4H21.3V20H2.7Z", 2, AN)) + khung + dau(1) + cham1,
    fill: mang("lien", KHOI + CHAM + thung) + khoet(den("t1", tron(5.3333, 6.6667, 1.3333)) + den("t2", tron(9.3333, 6.6667, 1.3333)) + lo, khoi(1)),
    "fill-duo": mo(0.4, mang("lien", KHOI, 2), khoi(2)) + dau(1) + mang("d1", tron(5, 6.3333, 1)) + mang("d2", tron(8.3333, 6.3333, 1)),
  };
};
// ---- window-minus ----
// Nét trừ nghỉ ở giữa; nét động dài 13,3333, đi từ phải sang trái như map-minus.
export const DAI = 13.3333, NGHI = "M15.3333 13H8.6667", DONG = `M15.3333 13H${(15.3333 - DAI).toFixed(4)}`;
/** moc: [lúc, đường cong, đầu trái, đầu phải]; ty: dãy mốc dời dọc. */
export const truGiuaCua = (dur, moc, ty) => { const k = truNgang(dur, moc.map(([t, e, a, b]) => [t, e, a + 7.6667, b + 7.6667]), { ty }); return { tru: { ...k.tru, o: "12 13" }, trun: { ...k.trun, o: "12 13" } }; };
const DUR = 940;
export default {
  y: "Dấu trừ co về giữa, cửa sổ rướn cao lên, rồi dấu trừ bật dài ra thì cả cửa sổ sập xuống đáy, lùn và hẹp lại như bị thu nhỏ, rồi cửa sổ bật cao về cỡ cũ, hai chấm nháy lần lượt",
  spec: spec(DUR, {
    // Lúc bẹp: gạch ngắn lại, nằm xa chấm và chấm không nháy, nếu không trông như mặt người.
    ...boGoc(DUR, {
      trai: "150O -.5, 215L -.5, 400S 1.3, 470L 1.3, 650G -.4, 800G 0", phai: "150O .5, 215L .5, 400S -1.3, 470L -1.3, 650G .4, 800G 0",
      tren: "150O -1.1, 215L -1.1, 400S 5.9, 470L 5.9, 650G -1.1, 800G 0", day: "150O -.3, 215L -.3, 400S 2.2, 470L 2.2, 650G -.4, 800G 0", n1: 550, n2: 630,
    }),
    ...truGiuaCua(DUR, [[0, "L", 8.6667, 15.3333], [150, "O", 10.9, 13.1], [190, "L", 10.9, 13.1], [290, "S", 7.4, 16.6], [360, "G", 8.5, 15.5], [470, "L", 8.5, 15.5], [650, "G", 8.8, 15.2], [800, "G", 8.6667, 15.3333]], "150O -.6, 215L -.6, 400S 6, 470L 6, 650G -.75, 800G 0"),
  }, { tron: true }),
  ve: veCua((c) => net("trun", NGHI, c) + net("tru", DONG, c, AN), netDen("trun", NGHI) + netDen("tru", DONG, 2, AN), "m10 6H8.6667c-.552 0-1-.448-1-1s.448-1 1-1h6.6667c.552 0 1 .448 1 1s-.448 1-1 1Z"),
};
