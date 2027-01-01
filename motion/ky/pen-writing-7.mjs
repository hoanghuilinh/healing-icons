import { spec, net } from "./_dung.mjs";
import { cach, mauDuong, yenDong } from "./chats.mjs";
import { CUOI, MUI, doanMuc, doc, veButMuc, veDoan } from "./pen-writing.mjs";
/** Dời cả hình vẽ (đường M, L, H, V, C viết hoa) sang chỗ khác ngay trong đường vẽ. */
export const doiCho = (html, dx, dy) => html.replace(/ d="([^"]*)"/g, (_, d) => ` d="${d.replace(/([MLHVC])([^A-Za-z]*)/g, (_m, c, n) => c + n.trim().split(/[\s,]+/).map((v, i) => +(+v + (c === "H" || (c !== "V" && i % 2 === 0) ? dx : dy)).toFixed(4)).join(" "))}"`);
const DX = 1.3333, NGOI = [MUI[0] + DX, MUI[1]], Y1 = 3.6667, Y2 = 8.3333, TRAI = 2.3333;
/** Bút cắm ngòi làm trụ rồi gạt như cần gạt. but: { tx, ty, r } quanh ngòi; thut: khúc đuôi thụt vào (lúc bút dựng đứng, chĩa về phía mắt nhìn); khe: dòng chữ cách bút bao nhiêu (mép tới mép); bat: từ lúc này dòng chữ chạy lại, qua chỗ cũ [dòng trên, dòng dưới] rồi về; tre: dòng dưới chạy sau. */
export const gatDong = (dur, { but, thut, khe = 0.85, bat, qua, tre = 45, xong }) => {
  const X = doc(dur, but.tx), V = doc(dur, but.ty), R = doc(dur, but.r), C = doc(dur, thut), op = yenDong(dur), P0 = mauDuong("M15.9 12.02L10.9742 9.4538M11.9709 9.3236L7.0212 14.2733C5.7585 15.536 5 20.3333 5 20.3333", 0.4);
  const vien = (t) => { const g = (R(t) * Math.PI) / 180, a = Math.cos(g), b = Math.sin(g), c = C(t) * Math.SQRT1_2; return [...CUOI.map(([u, v]) => [u + DX - c, v + c]), ...P0].map(([u, v]) => [NGOI[0] + X(t) + (u - NGOI[0]) * a - (v - NGOI[1]) * b, NGOI[1] + V(t) + (u - NGOI[0]) * b + (v - NGOI[1]) * a]); };
  const n = Math.round(dur * 0.06), dong = (y, nghi, k, tr) => {
    const Q = doc(dur, `${bat + tr}L 0, ${bat + tr + 170}O ${qua[k]}, ${xong - 90 + tr}G -.12, ${xong + tr}G 0`, nghi), E = [];
    // Bút ép thì dòng ngắn lại đúng theo thân bút; bút lui thì dòng đuổi theo.
    for (let i = 0; i <= n; i++) { const t = (dur * i) / n, W = vien(t); let e = Q(t); while (e > TRAI + 0.35 && cach([e, y], W) < 2 + khe) e -= 0.05; if (i && t < bat + tr) e = Math.min(e, Math.max(E[i - 1], 0)); E.push(i ? Math.min(e, E[i - 1] + 2.4) : nghi); }
    return doanMuc(dur, y, () => TRAI, (t) => { const u = Math.min(n - 1e-6, (t / dur) * n), i = Math.floor(u); return E[i] + (E[i + 1] - E[i]) * (u - i); }, op.dong);
  };
  return { but: { o: NGOI.join(" "), ...but }, duoi: { o: "12 12", up: "but", tx: thut.replace(/([OGFPSL]) (-?)/g, (_, c, s) => `${c} ${s ? "" : "-"}`).replace(/ -(\d*\.?\d+)/g, (_, v) => ` -${+(v * Math.SQRT1_2).toFixed(4)}`), ty: thut.replace(/ (-?\d*\.?\d+)(?=,|$)/g, (_, v) => ` ${+(v * Math.SQRT1_2).toFixed(4)}`) }, yen: { o: "12 12", op: op.yen }, da: dong(Y1, 11, 0, 0), db: dong(Y2, 5.6667, 1, tre) };
};
const DUR = 900;
export default {
  y: "Bút ngả ra lấy đà rồi cắm ngòi làm trụ, quật cả thân sang trái như cần gạt, ép hai dòng chữ dồn hết vào lề, bút ngả ra thì hai dòng lần lượt phóng chạy lại, trớn quá một chút rồi yên",
  spec: spec(DUR, gatDong(DUR, {
    but: { r: "130S 5, 325G -27, 375L -27, 610G 4, 790G 0", tx: "130S -.4, 325G 0, 375L 0, 610G -.2, 790G 0", ty: "130S .3, 325G 1.2, 375L 1.2, 610G .1, 790G 0" }, thut: "130L 0, 325G 2.4, 375L 2.4, 610G 0",
    bat: 385, qua: [2.6, 3.2], xong: 790,
  }), { tron: true }),
  ve: Object.fromEntries(Object.entries(veButMuc((c) => `[${c}]`)).map(([s, h]) => [s, doiCho(h, DX, 0).replace(/\[(\d)\]/, (_, c) => net("yen", "M2.3333 3.6667H11", +c) + net("yen", "M2.3333 8.3333H5.6667", +c) + veDoan("da", Y1, +c) + veDoan("db", Y2, +c))])),
};
