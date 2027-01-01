import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./circle-open-arrow-down-left.mjs";
import { quay, deu } from "./circle-dashed-clock.mjs";
// ===== Dùng chung cho đồng hồ có cung mũi tên (clock-rotate-*, history*) =====
// Cách dùng: const C = { a: { goc, dai, h } }  một hay nhiều cung, tên tuỳ ý:
//   goc: góc của chóp mũi trên màn hình (độ, 0 là bên phải, 90 là phía dưới); dai: cung dài bao nhiêu độ tính từ chóp về đuôi; h: mũi chạy theo kim đồng hồ (1) hay ngược (-1).
//   spec(DUR, dongHo(DUR, C, { a: {...}, phut, gio, ... }), { tron: true })  và  ve: veDongHo(C, { gio }).
// Mỗi dãy mốc là chuỗi như ở `spec` hoặc một hàm theo t (ví dụ `quay([...])` ở circle-dashed-clock.mjs). Thiếu thì đứng yên.
//   Từng cung: quay (độ, dương theo kim đồng hồ), duoi (đuôi rút về phía mũi, độ; âm là mọc dài thêm, tối đa THEM), cup (hai ngạnh cụp vào cung, độ), gai (phần ngạnh ngắn lại, 0 đến 1).
//   Kim: phut, gio (độ quanh tâm), nphut, ngio (phần kim ngắn lại). Cả đồng hồ: x, y (dời), s (co giãn).
// Kim quét ngang ngạnh trong của mũi thì cho cup 6, gai .14, nphut .23, ngio .38 để đủ khe 0,7 và kim giờ vẫn ngắn hơn kim phút rõ rệt. Ngạnh ngoài vươn tới bán kính 13,15: cup 6 và gai .14 thì còn 12,48, thêm s .946 là lọt khung. Cụp quá 10 độ thì đầu mũi thành cục đặc.
//   Nấc dừng của kim phút phải cách kim giờ trên 40 độ, không thì hai kim chập thành một.
const R = 9.6667, RAD = Math.PI / 180, O = "12 12", THEM = 20, so = (n) => +n.toFixed(4);
const diem = (r, a) => [12 + r * Math.cos(a * RAD), 12 + r * Math.sin(a * RAD)], chu = (p) => p.map(so).join(" ");
const chop = ({ goc }) => diem(R, goc);
/** Đầu ngạnh [dọc bán kính, dọc chiều chạy], đo từ hình gốc. */
const NGANH = [[1.9916, -3.4275], [-3.4269, -1.9898]];
const dauNganh = (C, [n, t]) => { const [x, y] = chop(C), c = Math.cos(C.goc * RAD), s = Math.sin(C.goc * RAD), k = t * C.h; return [x + n * c - k * s, y + n * s + k * c]; };
/** Cung từ chóp về đuôi, dài `dai` độ, chẻ khúc 10 độ. */
const cung = ({ goc, h }, dai) => { const n = Math.ceil(dai / 10); return `M${chu(diem(R, goc))}` + Array.from({ length: n }, (_, i) => `A${R} ${R} 0 0 ${h > 0 ? 0 : 1} ${chu(diem(R, goc - (h * dai * (i + 1)) / n))}`).join(""); };
const DU = 3;
const doDai = ([x, y]) => Math.hypot(x - 12, y - 12);
export const dongHo = (dur, cungs, moc) => {
  const f = (v, n = 0) => (typeof v === "function" ? v : v ? doc(n ? "s" : "tx", v, dur) : () => n), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2];
  const X = f(moc.x), Y = f(moc.y), S = f(moc.s, 1), K = (g) => khung(dur, O, undefined, g, DOI), nen = (t) => ({ tx: X(t), ty: Y(t), s: S(t) });
  const bp = {};
  for (const [n, C] of Object.entries(cungs)) {
    const m = moc[n] ?? {}, q = f(m.quay), duoi = f(m.duoi), cup = f(m.cup), gai = f(m.gai), v = chop(C).map((z) => z - 12);
    bp[`${n}c`] = { ...K((t) => ({ ...nen(t), r: q(t), d: (1 - (C.dai - duoi(t)) / (C.dai + THEM)) / 1.01 })), op: op.dong };
    NGANH.forEach((_, i) => { bp[`${n}n${i}`] = { ...K((t) => {
      const g = (i ? 1 : -1) * C.h * cup(t), a = q(t) * RAD, b = a + g * RAD, s = S(t);
      return { tx: X(t) + s * (v[0] * Math.cos(a) - v[1] * Math.sin(a) - v[0] * Math.cos(b) + v[1] * Math.sin(b)), ty: Y(t) + s * (v[0] * Math.sin(a) + v[1] * Math.cos(a) - v[0] * Math.sin(b) - v[1] * Math.cos(b)), s, r: q(t) + g, d: gai(t) / 1.01 };
    }), op: op.dong }; });
  }
  for (const k of ["phut", "gio"]) { const r = f(moc[k]), n = f(moc[`n${k}`]), L = k === "phut" ? 5.6667 : 5.2705; bp[k] = { ...K((t) => ({ ...nen(t), r: r(t), d: (1 - (L * (1 - n(t))) / (L + DU)) / 1.01 })), op: op.dong }; }
  return { ...gon({ ...bp, nen: K(nen) }), yen: { o: O, op: op.yen } };
};
/** Nét vòng có mũi: hình nghỉ và phần động. nghi: { net, to }; trả hàm (màu, 1 nếu là bản tô). */
export const veVongCung = (cungs, nghi) => (c, to) => (to ? mang("yen", nghi.to, c) : net("yen", nghi.net, c)) + Object.entries(cungs).map(([n, k]) => net(`${n}c`, cung(k, k.dai + THEM), c, AN) + NGANH.map((g, i) => net(`${n}n${i}`, `M${chu(chop(k))}L${chu(dauNganh(k, g))}`, c, AN)).join("")).join("");
/** Bốn style. vongDam: vòng màu 1 ở Fill Duo, chỉ hình vẽ thêm là mờ. gio: đầu kim giờ lúc nghỉ (mặc định 4 giờ); nghi: { net, kim, to, kimTo } là nét vòng, nét kim ở bản nét và khối vòng, khối kim ở bản tô, lấy `d` từ `public/svg/` để hình nghỉ trùng từng điểm ảnh; them: hình vẽ thêm (chấm, chữ), hàm (màu vòng, style). */
export const veDongHo = (cungs, { gio = [16.3333, 15], nghi, them = () => "", vongDam = false }) => {
  const vong = veVongCung(cungs, nghi);
  const l = doDai(gio), [u, v] = gio.map((z) => (z - 12) / l);
  // Ba đơn vị cuối của kim không bao giờ vẽ tới, chỉ nới khung bao cho Chromium khỏi cắt cứng mép nét thẳng đứng.
  const kim = (c, to) => (to ? mang("yen", nghi.kimTo, c) : net("yen", nghi.kim, c)) + net("phut", "M12 12V6.3333h1h-2", c, AN) + net("gio", `M12 12L${chu(gio)}L${chu([gio[0] + 3 * u, gio[1] + 3 * v])}`, c, AN);
  const DIA = "M12 21.6667a9.6667 9.6667 0 1 0 0-19.3333 9.6667 9.6667 0 0 0 0 19.3333Z";
  return {
    outline: kim(2) + vong(1) + them(1, "outline"),
    "outline-duo": mang("nen", DIA, 2, 'opacity=".3"') + kim(1) + vong(1) + them(1, "outline-duo"),
    fill: kim(2, 1) + vong(1, 1) + them(1, "fill"),
    "fill-duo": kim(1, 1) + (vongDam ? vong(1, 1) + mo(0.4, them(2, "fill-duo")) : mo(0.4, vong(2, 1), them(2, "fill-duo"))),
  };
};
export const muot = (u) => u * u * (3 - 2 * u), em = (u) => 1 - (1 - u) ** 2;
// ===== clock-rotate-clockwise =====
export const C = { a: { goc: 157.73, dai: 336.1, h: 1 } };
/** Mũi và đuôi chạy lệch nhịp như sâu đo: đuôi dồn lên trước, mũi vọt theo sau. */
export const sau = (mui, duoi) => ({ quay: quay(mui), duoi: (t) => quay(duoi)(t) - quay(mui)(t) });
const DUR = 940;
export default {
  y: "Mũi tên vòng vặn lùi lấy đà, đuôi cung phóng lên trước, quét qua số 12 thì cuốn kim phút chạy theo, kim quẹt kim giờ giật một cái, mũi tên đuổi theo sau kéo cung dài ra đủ vòng rồi kim về đúng 12 giờ",
  spec: spec(DUR, dongHo(DUR, C, {
    a: { ...sau([[0, 0], [140, -16, em], [165, -16, em], [610, 367, (u) => deu(u, 0.3)], [760, 360, muot], [DUR, 360, muot]], [[0, 0], [135, -12, em], [158, -12, em], [600, 368, (u) => deu(u, 0.27)], [740, 360, muot], [DUR, 360, muot]]),
      cup: "130S 6, 590L 6, 760G 0", gai: "130S .14, 590L .14, 760G 0" },
    phut: quay([[0, 0], [140, -12, em], [265, -12, em], [640, 368, (u) => deu(u, 0.14)], [785, 360, muot], [DUR, 360, muot]]),
    gio: "140S -8, 355L -8, 430O 14, 620S -3, 770G 0",
    nphut: "140S .23, 590L .23, 770G 0", ngio: "140S .38, 590L .38, 770G 0", s: "140S .946, 600L .946, 760G 1",
  }), { tron: true }),
  ve: veDongHo(C, { nghi: {
    net: "M2.3371 11.7301C2.48 6.5161 6.7516 2.3333 12 2.3333c5.3387 0 9.6667 4.328 9.6667 9.6667S17.3387 21.6667 12 21.6667c-4.028 0-7.4797-2.4636-8.9323-5.9651M2.5067 19.5933l.544-3.9266 3.9253.5426", kim: "M12 6.3333V12l4.3333 3",
    to: "M12.0001 1.3333C6.181 1.3333 1.4974 5.888 1.3373 11.703c-.0143.5522.4205 1.0118.9726 1.0267.5625.0423 1.0118-.4198 1.0274-.972.1289-4.724 3.9349-8.4245 8.6628-8.4245 4.7786 0 8.6666 3.888 8.6666 8.6666s-3.888 8.6667-8.6666 8.6667c-2.8875 0-5.5058-1.43-7.1031-3.735l1.9429.2689c.5352.0729 1.0521-.3073 1.1276-.8541s-.3073-1.0515-.8541-1.1276l-3.9258-.543c-.5338-.0696-1.0507.306-1.1275.8535l-.5443 3.9264c-.0755.5469.306 1.0521.8541 1.1276a1 1 0 0 0 .138.0097c.4909 0 .9194-.362.9896-.8626l.1532-1.1068c1.9892 2.5133 5.0289 4.0429 8.3495 4.0429 5.8814 0 10.6666-4.7852 10.6666-10.6666S17.8815 1.3333 12.0001 1.3333",
    kimTo: "M12 5.3333c-.5521 0-1 .4479-1 1V12c0 .3281.1615.6355.4309.8223l4.3334 3A.993.993 0 0 0 16.332 16a.997.997 0 0 0 .8229-.4309c.3151-.4538.2019-1.0768-.2526-1.3914l-3.9024-2.7019V6.3333c0-.5521-.4478-1-.9999-1",
  } }),
};
