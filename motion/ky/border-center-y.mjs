import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { luoi, nhan, veVien } from "./border-bottom.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { noiDay } from "./u-turn-to-left.mjs";
// ===== Quất dây: một bụng sóng chạy dọc vạch từ trái sang phải, bướu đi trước hất chấm trên, trũng theo sau dập chấm dưới =====
const W = 8.2, X0 = 3.6667, C = luoi((c, r) => r === 2);
const lien = (C, K) => noiDay(C, K).replace(/(h-?[\d.]+)+/g, (m) => `h${+m.split("h").reduce((a, b) => a + +b, 0).toFixed(1)}`); // gộp các khúc thẳng liền nhau
const song = (u) => (Math.abs(u) < 1 ? 1.25 * Math.sin(Math.PI * u) * (1 - u * u) : 0), DINH = 0.42 * W;
/** bien: biên độ sóng; t0, t1: lúc tâm sóng ở trước đầu trái, khỏi đầu phải; nhac: mốc đầu trái nhấp xuống lấy đà; nay: dãy mốc nẩy của một chấm (dương là ra xa vạch), 120 ms là khoảng lúc đỉnh sóng qua cột đó (cho: chấm trên, riêng cột trái, chấm dưới chờ thêm mấy ms để sóng tới sát rồi mới bật); nhip: nền đổi dáng mỗi mấy khung hình. */
export const quatDay = (dur, { bien, t0, t1, nhac, nay, nhip = 2, cho = [8, 17, 16] }) => {
  const dau = X0 - W, V = (20.3333 + W - dau) / (t1 - t0), tam = (t) => dau + V * (t - t0), qua = (x, h) => t0 + (x - h * DINH - dau) / V + (h > 0 ? cho[0] + cho[1] * Math.max(0, 1 - (x - X0) / 4.1667) : cho[2]), H = doc("tx", nhac, dur), K = doc("tx", nay, 2000), DOI = 120;
  const nhay = (x, h) => (t) => (t <= 0 || t >= dur ? 0 : K(t - qua(x, h) + DOI));
  const Y = (t, x) => 12 - bien * song((x - tam(t)) / W) + (H(t) * (20.3333 - x)) / 16.6667;
  const P = dangNe(dur, "v", (t) => (t > t0 && t < t1 && [0, 1, 2, 3, 4, 5, 6, 7, 8].some((i) => Math.abs(Y(t, X0 + i * 2.0833) - 12) > 0.25 + H(t)) ? [t] : [0]), [0.01]);
  // Nhịp nhấp đầu: vạch thẳng nghiêng quanh đầu phải, không tốn dáng.
  P.bp.v0 = { ...P.bp.v0, o: "20.3333 12", r: nhan(nhac, -Math.asin(1 / 16.6667) * 180 / Math.PI) };
  const day = ([t]) => (t ? lien((x) => [x, Y(t, x)], [0, 1, 2, 3].map((i) => X0 + (i * 16.6667) / 3)) : "M20.3333 12H3.6667");
  // Nền nhạt: mép trên, mép dưới đi theo hai hàng chấm ngoài cùng, nhip khung hình một dáng.
  const N = dangNe(dur, "n", (t) => { const i = Math.round(t * 0.06), v = (i - (i % nhip) + (nhip - 1) / 2) / 0.06; return [v > t0 && [0, 1, 2, 3, 4].some((c) => [1, -1].some((h) => Math.abs(nhay(3.6667 + c * 4.1667, h)(v)) > 0.25)) ? v : 0]; }, [0.01]);
  const nen = ([t]) => { if (!t) return "M20.6667 3.3333H3.3333V20.6667H20.6667Z"; const f = (h) => lien((x) => [x, 12 - h * (8.6667 + nhay(x, h)(t))], [3.3333, 7.8333, 12, 16.1667, 20.6667]); const a = f(1), b = lien((x) => [24 - x, 12 + 8.6667 + nhay(24 - x, -1)(t)], [3.3333, 7.8333, 12, 16.1667, 20.6667]); return `${a}${b.replace("M", "L")}Z`; };
  // Mốc nẩy dời theo giờ đỉnh sóng tới cột, viết thẳng nên nhẹ hơn lấy mẫu từng khung.
  const bp = Object.fromEntries(C.map((o) => { const h = o.r < 2 ? 1 : -1, tre = qua(o.x, h) - DOI; return [o.n, { o: `${o.x} ${o.y}`, ty: nay.split(", ").map((m) => m.replace(/^([\d.]+)([A-Z]) (.+)$/, (_, t, e, v) => `${+(+t + tre).toFixed(1)}${e} ${+(-h * v).toFixed(3) + 0}`)).join(", ") }]; }));
  return { do: { Y, nhay }, spec: spec(dur, { ...P.bp, ...N.bp, ...bp }, { tron: true }), ve: veVien({ vach: (c) => lopDang(P, day, "net", c), nen: lopDang(N, nen, "mang", 2), nhom: C.map((o) => [o.n, [o]]) }) };
};
export const gon = ({ spec, ve }) => ({ spec, ve });
export default {
  y: "Quất dây: đầu trái của vạch nhấp xuống rồi vẩy mạnh, một bụng sóng chạy dọc dây sang phải, bướu sóng tới cột nào thì hất chấm phía trên nẩy lên, trũng sóng theo sau dập chấm phía dưới văng xuống, sóng ra tới đầu phải thì dây phẳng lại và chấm rơi về",
  ...gon(quatDay(900, { bien: 3, t0: 130, t1: 455, nhac: "95S .9, 130L .9, 190S 0", nay: "80L 0, 155O 2.35, 180L 2.35, 300S -.3, 410S 0" })),
};
