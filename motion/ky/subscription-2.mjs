import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { yenDong } from "./chats.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
import { cungMui, dangDola, DIA, duoiRut, veDola } from "./subscription.mjs";
// Hai cung thúc đuôi nhau theo lượt: cung a húc đuôi cung b, b chạy vòng lại húc đuôi a. Mỗi cung đi nửa vòng là chiếm đúng chỗ của nhau.
const DAI = 156.12, NGHI = "m21.667 4.333-.72 4a9.67 9.67 0 0 0-18.61 3.399", NGHI2 = "m2.333 19.667.72-4a9.67 9.67 0 0 0 18.61-3.4";
/** a, b: góc hai cung (xong ở 180); thu: vòng thu nhỏ; rut: đuôi co lại (độ); tim: cỡ đô la; h: cả khối. */
/** Hai cung cách nhau ít nhất 0,7: cung nào đuổi kịp đuôi cung kia thì bị chặn lại tới khi cung kia chạy. */
const chan = (dur, a, b, rut) => { const [A, B, V] = [a, b, rut].map((m) => doc("tx", m, dur)), L = (t) => Math.max(2, V(t) + 1), n = Math.round(dur * 0.12), ghi = (f) => Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${+t.toFixed(1)}L ${+f(t).toFixed(2)}`).join(", "); return [ghi((t) => Math.min(A(t), B(t) + L(t))), ghi((t) => Math.min(B(t), A(t) + L(t)))]; };
export const thucDuoi = (dur, { a: a0, b: b0, thu, rut, tim, h }) => {
  // Fill lúc nghỉ dùng đúng hai mảng gốc (cung b gốc không phải ảnh xoay nửa vòng của cung a).
  const op = yenDong(dur), [a, b] = chan(dur, a0, b0, rut);
  const U = thu ? doc("tx", thu, dur) : () => 0, phu = h ? Object.values(h) : [], dang = (ten, up, r) => duoiRut(dangNe(dur, ten, giuNac(dur, (t) => [U(t), 1], [0.25, 1]), [0.01, 1], { up, tranh: [r, rut, ...phu] }), DAI, rut), A = dang("p", "a", a), B = dang("q", "b", b), E = dangDola(dur, { to: tim }, { nac: [0.06, 0.06], tranh: phu });
  // Dáng đầu p0, q0 chỉ hiện trong lúc động; lúc nghỉ là lớp yen (hình gốc).
  const an = (bp, ten) => ({ ...bp, [ten]: { ...bp[ten], op: `${(bp[ten].op ?? "0L 1").replace(/^0L 1/, "0L 0, 1L 1").replace(new RegExp(`, ${dur}L 1$`), "")}, ${dur - 3}L 1, ${dur - 2}L 0` } });
  const cung = (c, yen = net("yen", NGHI, c) + net("yen", NGHI2, c)) => (lopDang(A, cungMui(DAI, NGHI), "net", c) + lopDang(B, cungMui(DAI, NGHI2, 1), "net", c)).replace(/(data-part="[pq]0" d="[^"]*") ?\/>/g, `$1 ${AN}/>`) + yen;
  return {
    spec: spec(dur, { ...(h ? { root: { o: "12 12", ...h } } : {}), ...nhe({ a: { o: "12 12", r: a }, b: { o: "12 12", r: b } }), yen: { o: "12 12", op: op.yen }, nen: { o: "12 12", s: thu ? thu.replace(/([LSOG]) (-?[\d.]+)/g, (_, c, v) => `${c} ${+(1 - 0.08 * v).toFixed(3)}`) : "1L 1" }, ...an(A.bp, "p0"), ...an(B.bp, "q0"), ...E.bp }, { tron: true }),
    ve: { outline: cung(1) + veDola(E, 2), "outline-duo": mang("nen", DIA, 2, 'opacity=".3"') + veDola(E, 1) + cung(1), fill: veDola(E, 2) + cung(1, mang("yen", "M2.3373 12.7318q-.0137.0002-.0274-.0007c-.5521-.0149-.9869-.4747-.9726-1.0267.1588-5.8157 4.8424-10.3711 10.6628-10.3711 3.3723 0 6.4595 1.5633 8.4452 4.142l.237-1.3192c.0976-.5436.6185-.8984 1.1614-.8073.5443.0983.905.6179.8074 1.1615l-.72 4a1.001 1.001 0 0 1-.879.817c-.4349.0501-.8606-.2031-1.0312-.6146-1.3398-3.2682-4.4882-5.3795-8.0207-5.3795-4.7292 0-8.5339 3.7012-8.6628 8.4257-.0156.543-.4597.9729-1.0001.9729M12 22.6667c-3.3724 0-6.4596-1.5634-8.4453-4.142l-.237 1.3192a.998.998 0 0 1-1.1614.8073 1 1 0 0 1-.8074-1.1615l.72-4c.0795-.4374.4375-.7708.879-.817.4361-.0534.862.2037 1.0312.6145 1.3398 3.2683 4.4882 5.3796 8.0208 5.3796 4.7292 0 8.5338-3.7012 8.6628-8.4258.0156-.5521.4584-1.0201 1.0273-.972.5521.015.9869.4747.9727 1.0267-.1588 5.8158-4.8423 10.371-10.6627 10.371")), "fill-duo": veDola(E, 1) + mo(0.4, cung(2)) },
  };
};
export default {
  y: "Thúc đuôi nhau: hai cung co đuôi lấy đà, cung trên phóng tới húc vào đuôi cung dưới, cung dưới bị hất chạy nửa vòng quay lại húc trúng đuôi cung trên, mỗi cú húc đồng đô la đập một nhịp như tim, rồi hai cung duỗi dài nằm đúng chỗ của nhau",
  ...thucDuoi(940, {
    a: "130S -16, 150L -16, 242F 30, 355S 66, 405L 68, 580S 185, 750S 179, 860S 180", b: "130S -16, 236L -16, 405S 112, 590S 185, 750S 179, 860S 180",
    thu: "130S 1, 700L 1, 850S 0", rut: "145S 40, 560L 40, 740S 0", tim: "130S .94, 238L .94, 303O 1.19, 392S .97, 465O 1.22, 640S .96, 780S 1",
  }),
};
