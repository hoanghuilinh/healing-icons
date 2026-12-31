import { spec, den } from "./_dung.mjs";
import { SAO, hoSao, nhaySao, veSao } from "./file-star.mjs";
import { veGhim } from "./pin-clock.mjs";
import { TRAI, haiNet, lienNet, theo } from "./pin-pen.mjs";
const X = 18.6667, Y = { "": 14.0907, T: 14.7573, D: 13.4239 }, BAN = { outline: "", "outline-duo": "", fill: "T", "fill-duo": "D" };
const DINH = SAO(X, Y[""]).match(/-?[\d.]+/g).map(Number);
// Đỉnh sao theo toạ độ khung, khép kín.
const GOC = [[DINH[0], DINH[1]]]; for (let i = 2; i < DINH.length; i += 2) GOC.push([GOC.at(-1)[0] + DINH[i], GOC.at(-1)[1] + DINH[i + 1]]);
GOC.push(GOC[0]);
/** Ba bản của sao (Outline, Fill, Fill Duo) cùng một cú nhảy, kèm hai nét ghim né sao. nhay(y): bộ phận { nhay, sao } của file-star ở độ cao y. */
export const saoGhim = (dur, than, nhay) => {
  const k = nhay(Y[""]), N = theo(dur, k.nhay), S = theo(dur, k.sao);
  return {
    mep: { o: "13 19", up: "nhay", tx: `165L 0, 225G 3, ${dur - 360}L 3, ${dur - 250}G 0`, ty: `165L 0, 225G -1, ${dur - 360}L -1, ${dur - 250}G 0` },
    ...lienNet(dur, { than, hinh: (t) => { const n = N(t), s = S(t); return [{ d: GOC.map((p) => n(s(p))), r: 3 }]; }, phai: [18.9888, 10.1133], chan: [12.1377, 21.1204], chan2: [12.0257, 21.1881] }),
    ...Object.fromEntries(Object.entries(Y).flatMap(([h, y]) => { const b = nhay(y); return [["nhay" + h, b.nhay], ["sao" + h, { ...b.sao, up: "nhay" + h }]]; })),
  };
};
/** Đổi quãng sao giữ lùi vào khỏi mép 24 (nhaySao mặc định -.1733); bản tự do không cần lùi. */
export const gian = (b, v) => ({ ...b, nhay: { ...b.nhay, sx: b.nhay.sx.replace("1.06", "1.04"), tx: b.nhay.tx.replaceAll("-.1733", v), ty: b.nhay.ty.replaceAll("-.1733", v) } });
// Outline Duo gốc cắt cong sát chân ghim hơn khoảng hở quanh sao: mảnh khoét nhỏ `mep` đi theo sao, sao nhảy thì lùi hẳn vào trong khoảng hở để mép không có bậc.
const CHAN_DUO = den("mep", "M12.6 17.5C12.4 18.7 12.75 19.6 13.3 20.25L13.55 20.55L15.5 21L15 17.5Z", 'stroke="#000" stroke-width="1.6" stroke-linejoin="round"');
const DUR = 880, T = 500;
// Ghim treo ở lỗ tròn mà đung đưa: đầu ghim gần tròn nên quay quanh lỗ thì không lấn mép khung, chỉ mũi văng xa.
const than = { o: "11 10.3333", r: "190L 0, 345O 27, 395S 28, 540S 0, 625S -5.5, 740G 1.8, 840G 0", tx: `190L 0, 340O -.7, ${T - 60}L -.6, 640G 0`, ty: `190L 0, 330O -.5, 440G -.3, 545F 0` };
export default {
  y: "Sao nhún xuống rồi bật nhảy lên xoay đúng một cánh, đá văng mũi ghim ra, cây ghim đung đưa quanh lỗ tròn như quả lắc, sao đáp xuống thì mũi ghim văng về cắm đúng chỗ cũ",
  spec: spec(DUR, { than, vong: { o: "11 10.3333", up: "than" }, ...saoGhim(DUR, than, (y) => gian(nhaySao(DUR, X, y, T, { cao: 1.7 }), "-.155")) }, { tron: true }),
  ve: veGhim({
    vien: Array(2).fill("M11 2.3333" + TRAI), ho: hoSao(X, Y[""]) + CHAN_DUO, hoT: hoSao(X, Y.T, "saoT"), hoD: hoSao(X, Y.D, "saoD"),
  }, (c, s) => (s === "outline" ? haiNet("M11 2.3333C15.3439 2.3333 18.8711 5.7999 18.9888 10.1133", "M3 10.3333C3 16.3333 8.8889 21 11 21.6667C11.3072 21.5696 11.7003 21.3785 12.1377 21.1204")
    : s === "outline-duo" ? haiNet("M11 2.3333C15.0675 2.3333 18.8397 5.5221 19 10.1065", "M3 10.3333C3 16.3333 8.8889 21 11 21.6667C11.2815 21.5777 11.6331 21.4131 12.0257 21.1881", "chan2") : "")
    + veSao(X, Y[BAN[s]], c, s).replaceAll('"sao"', `"sao${BAN[s]}"`)),
};
