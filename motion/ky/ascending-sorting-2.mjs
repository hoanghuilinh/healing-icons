import { spec, net, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { CHAY, NGHI } from "./arrows-opposite-direction-x.mjs";
import { dong, netDong, SOM, veXep } from "./ascending-sorting.mjs";
// Mũi tên bẻ góc là một con rắn bò trong ống: mui, duoi là quãng đi dọc ống của mũi và đuôi (dương là tiến tới), xoe là góc ngạnh bạt ra (âm là khép lại), thu là phần ngạnh rút vào đỉnh (0 đến 0,6) để lách qua góc hẹp không thành cục.
const R = 2.6667, CUNG = (R * Math.PI) / 2, so = (n) => +n.toFixed(4), GIUA = 13, VUON = 7;
// Ống tính từ mũi lúc nghỉ lùi lại: thẳng 5,3333, cung R, rồi xuống.
const o = (s) => { const a = 5.3333 + s; if (a >= 0) return [5.6667 + a, 5]; if (a >= -CUNG) { const g = -a / R; return [5.6667 - R * Math.sin(g), 5 + R * (1 - Math.cos(g))]; } return [3, 7.6667 - a - CUNG]; };
const cung = Array.from({ length: 10 }, (_, i) => o(-5.3333 - CUNG * (1 - i / 9)));
const TREN = `M3 ${GIUA}V7.6667` + cung.slice(1).map(([x, y]) => `A${R} ${R} 0 0 1 ${so(x)} ${so(y)}`).join("") + `H${11 + VUON}`, D1 = GIUA - 7.6667 + CUNG + 5.3333 + VUON;
// Đoạn giấu ở cuối bẻ ngang để nới khung bao, thiếu nó thì nét đứng tuyệt đối bị Chromium cắt mép thành bậc.
const DUOI = `M3 ${GIUA}V${so(19.6667 + VUON - 2.4)}h1.2h-1.2`, D2 = 6.6667 + VUON, NGANH = [["1", "M11 5 8 2", 1], ["2", "M11 5 8 8", -1]];
/** hut: mũi quay theo đoạn ống dài bấy nhiêu ngay sau nó, nên qua góc thì ngoẹo dần. */
export const ran = (dur, { mui, duoi, xoe = "1L 0", thu = "1L 0" }, hut = 5.3) => {
  const M = track("t", mui, dur), K = track("t", duoi, dur), X = track("t", xoe, dur), N = track("t", thu, dur), them = [...M, ...K, ...X, ...N].map((m) => m[0]);
  const lay = (k, f) => ({ [k]: { ...khung(dur, "11 5", undefined, f, them), ...CHAY(dur, [mui, duoi, xoe, thu]) } });
  const dau = (d) => (t) => { const s = tai(M, t), [x, y] = o(s), [u, v] = o(s - hut); return { tx: x - 11, ty: y - 5, r: (Math.atan2(y - v, x - u) * 180) / Math.PI + d * tai(X, t), d: tai(N, t) / 1.01 }; };
  return { ...lay("rt", (t) => ({ d: (VUON - tai(M, t)) / D1 / 1.01 })), ...lay("rd", (t) => ({ d: (VUON + tai(K, t)) / D2 / 1.01 })), ...Object.assign({}, ...NGANH.map(([k, , d]) => lay("r" + k, dau(d)))) };
};
const H1 = dong("h", 15, 21, 5), H2 = dong("i", 8, 21, 12.3333), H3 = dong("k", 8, 21, 19.6667);
// Dòng đầu không bao giờ để mũi chạm: đầu trái của nó bị mũi đẩy đi khi khe chỉ còn khoảng 0,9.
const day = (dur, mui, moc) => { const M = track("t", mui, dur), K = track("t", moc, dur); return khung(dur, "", "", (t) => ({ v: Math.max(tai(K, t), tai(M, t) - 1) }), K.map((m) => m[0])).v; };
/** ten: như ran; d1, d2, d3: dòng đầu, giữa, cuối { mui, duoi, ty } (mui là đầu phải, duoi là đầu trái, dương là sang phải đối với mui, duoi). */
export const chen = (T, ten, d1, d2, d3, dur = T - SOM) => spec(T, { ...NGHI(dur), ...ran(dur, ten), ...H1.di(dur, { ...d1, duoi: day(dur, ten.mui, d1.duoi) }), ...H2.di(dur, d2), ...H3.di(dur, d3) }, { tron: true });
export default {
  y: "Mũi tên thu ngạnh tụt lùi qua góc ống xuống dưới, rồi trườn lên, uốn qua góc chui vào đầu danh sách, xoè ngạnh húc dòng đầu dạt sang, dòng đầu rơi xuống đẩy dòng dưới nhường một nấc rồi cả chồng nảy về",
  spec: chen(1020,
    { mui: "240S -9.7, 265L -9.7, 535S 1.6, 585L 1.6, 790S -.4, 930G 0", duoi: "240S -2.2, 275L -2.2, 545S 4.5, 585L 4.5, 800S -.3, 930G 0", thu: "20L 0, 85S .6, 170L .6, 240S 0, 285L 0, 345S .6, 440L .6, 530S 0", xoe: "100S -19, 455L -19, 555S 7, 585L 7, 790S -3, 930G 0" },
    { mui: "495L 0, 575S .7, 625L .7, 825S -.1, 975G 0", duoi: "495L 0, 575S 2.4, 625L 2.4, 825S -.2, 975G 0", ty: "515L 0, 635S 3, 675L 3, 870S -.5, 975G 0" },
    { mui: "1L 0", ty: "560L 0, 670S 2.7, 705L 2.7, 890S -.4, 985G 0" },
    { mui: "1L 0", ty: "600L 0, 700S 2.3, 730L 2.3, 905S -.3, 995G 0" },
  ),
  ve: veXep(
    { net: "M8 2 11 5 8 8M11 5h-5.3333c-1.4728 0-2.6667 1.1939-2.6667 2.6667v12", dong: (c) => net("rd", DUOI, c, AN) + net("rt", TREN, c, AN) + NGANH.map(([k, d]) => net("r" + k, d, c, AN)).join(""), to: "m7.2929 7.2929c-.3907.3907-.3907 1.0235 0 1.414.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l3-3c.3907-.3907.3907-1.0235 0-1.414L8.7071 1.2929c-.3907-.3907-1.0235-.3907-1.414 0s-.3907 1.0235 0 1.414l1.2929 1.2929h-2.9193c-2.0221 0-3.6667 1.6445-3.6667 3.6667v12c0 .5521.4479 1 1 1s1-.4479 1-1V7.6667c0-.9193.7473-1.6667 1.6667-1.6667h2.9193l-1.2929 1.2929Z" },
    { net: netDong(15, 21, 5) + netDong(8, 21, 12.3333) + netDong(8, 21, 19.6667), dong: (c) => H1.net(c) + H2.net(c) + H3.net(c) },
  ),
};
