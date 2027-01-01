import { spec, mang, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { roi } from "./square-caret-down.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho square-dotted-arrow-*: mũi tên và mười một hạt rời quanh ô =====
const s = (n) => `${+n.toFixed(2) + 0}`;
const hat = (i, [x, y], c) => mang(`h${i}`, `M${x} ${+(y - 1).toFixed(4)}a1 1 0 1 0 0 2a1 1 0 1 0 0-2Z`, c);
/** T: mũi tên như tenKeo; HAT: [[x, y]...]; ten: mốc mũi tên; hat: mỗi hạt { tx, ty }; nen: { f: (t) => số của dáng, nac, ve: dáng thành đường } là tấm nhạt Outline Duo khuyết theo mũi tên, hoặc một đường nếu tấm đứng yên. */
export const oHat = (dur, T, HAT, { ten, hat: di, nen }) => {
  const F = typeof nen === "string" ? null : dangNe(dur, "o", nen.f, nen.nac), cac = (c) => HAT.map((p, i) => hat(i, p, c)).join("");
  return {
    spec: spec(dur, { ...F?.bp, ...Object.fromEntries(HAT.map((p, i) => [`h${i}`, { o: p.join(" "), ...di[i] }])), ...nhe(tenKeo(dur, T, ten)) }, { tron: true }),
    ve: { outline: cac(1) + veTen(T, 2), "outline-duo": mo(0.3, F ? lopDang(F, nen.ve, "mang", 2) : mang("o", nen, 2)) + cac(1) + veTen(T, 1), fill: cac(1) + veTen(T, 2), "fill-duo": mo(0.4, cac(2)) + veTen(T, 1) },
  };
};
// ===== square-dotted-arrow-bottom-left: pít tông =====
const T = { chop: [11.6667, 12.3333], canh: [[3.6667, 12.3333], [11.6667, 20.3333]], duoi: [3.6667, 20.3333] }, A = 3.6667, B = 7.8333, C = 12, D = 16.1667, E = 20.3333;
const HAT = [[C, A], [E, C], [E, A], [D, A], [B, A], [A, A], [E, E], [D, E], [E, D], [E, B], [A, B]];
/** Đẩy mạnh bao nhiêu phần: hai hàng đối diện võng nhất ở giữa, hạt ở gần đuôi tên hầu như đứng yên. */
const PHAN = [1, 1, 0.85, 1.08, 0.62, 0.22, 0.22, 0, 0.62, 1.08, 0];
/** Ô nhạt: k là đầu tên đi tới mỗi trục, p là góc trên phải dạt ra. */
const nenO = ([k, p]) => { const x = 11.6667 + k, y = 12.3333 - k; return `M${s(20.6667 + p)} ${s(6 - p)}C${s(20.6667 + p)} ${s(4.53 - p)} ${s(19.47 + p)} ${s(3.3333 - p)} ${s(18 + p)} ${s(3.3333 - p)}Q12 ${s(3.3333 - 1.5 * p)} 6 3.33C4.53 3.33 3.33 4.53 3.33 6V${s(y)}H${s(x)}V20.67H18C19.47 20.67 20.67 19.47 20.67 18Q${s(20.6667 + 1.5 * p)} 12 ${s(20.6667 + p)} ${s(6 - p)}Z`; };
/** mui: mốc mũi tên; day, hut: hạt dạt ra, bị hút vào xa nhất; moc: [lúc hạt gần nhất rời chỗ, dạt xa nhất, hết giữ, hút sâu nhất, về]; tre: hạt xa trễ thêm (ms mỗi đơn vị). */
export const pitTong = (dur, ten, { day, hut, moc: [t0, t1, t2, t3, t4], tre = 7, nac = [0.4, 0.25] }) => {
  const mui = doc("tx", ten.mui, dur), nho = (h) => doc("tx", h, dur);
  const cho = HAT.map(([x, y], i) => { const a = x - 11, b = y - 13, l = Math.hypot(a, b), e = Math.round((l - 9) * tre), m = (u) => `${t0 + e}L 0, ${t1 + e}O ${s(u * day)}, ${t2 + e}L ${s(u * day)}, ${t3 + e}S ${s(-u * hut)}, ${t4 + e}S 0`; return PHAN[i] ? { tx: m((a / l) * PHAN[i]), ty: m((b / l) * PHAN[i]) } : {}; });
  const goc = nho(cho[2].tx);
  return oHat(dur, T, HAT, { ten, hat: cho, nen: { f: (t) => [mui(t) * Math.SQRT1_2, goc(t) * 0.8], nac, ve: nenO } });
};
export default {
  y: "Pít tông: mũi tên rút về góc lấy hơi rồi thọc thẳng vào giữa ô, dồn hơi làm hai hàng hạt đối diện phồng võng ra như màng trống, mũi rút phắt lại thì hạt bị hút lõm vào đuổi theo, rồi xếp về hàng",
  ...pitTong(880, { mui: `165S -1.6, 200L -1.6, ${roi(200, -1.6, 312, 4.2)}, 360O 5.2, 405L 5.2, 560S -1, 740G 0`, duoi: "165S -1.3, 210L -1.3, 360S 1.2, 405L 1.2, 580S -.5, 750G 0", cup: "200L 0, 310S 7, 380O -3, 560S 0" }, { day: 2.45, hut: 1.1, moc: [268, 365, 420, 585, 760] }),
};
