import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Đai ốc dựng trên góc nhọn, quay quanh trục đứng: mỗi góc quay một dáng vẽ bằng toạ độ nên nét luôn dày 2 =====
const DO = Math.PI / 180, s = (v, n = 1) => `${+v.toFixed(n) + 0}`.replace(/^(-?)0\./, "$1.");
// Nửa phải của viền, từ đỉnh xuống đáy; nửa trái soi gương.
const PHAI = [[1.338, -8.8907], [7.0047, -5.604], [7.8273, -5.1267], [8.3333, -4.248], [8.3333, -3.2973], [8.3333, 3.2973], [8.3333, 4.248], [7.8273, 5.1267], [7.0047, 5.604], [1.338, 8.8907]];
const VO = "M20.3333 15.2973V8.7027c0-.9507-.5067-1.8293-1.3293-2.3067l-5.6667-3.2867c-.828-.48-1.848-.48-2.676 0L4.996 6.396c-.8227.4773-1.3293 1.356-1.3293 2.3067v6.5947c0 .9507.5067 1.8293 1.3293 2.3067l5.6667 3.2867c.828.48 1.848.48 2.676 0l5.6667-3.2867c.8227-.4773 1.3293-1.356 1.3293-2.3067Z";
/** g: góc quay trong nửa vòng (0 đến 180, 90 là thấy cạnh). Bề dày đai ốc giữ cho thân không dẹt quá 0,3. */
const vo = ([g]) => {
  if (!g) return VO;
  const k = 0.3 + 0.7 * Math.abs(Math.cos(g * DO)), P = (i, d, t = 1) => { const [x, y] = PHAI[i]; return `${s(12 + d * x * k)} ${s(12 + t * y)}`; };
  return `M${P(0, 1)}L${P(1, 1)}C${P(2, 1)} ${P(3, 1)} ${P(4, 1)}V${s(15.2973)}C${P(6, 1)} ${P(7, 1)} ${P(8, 1)}L${P(9, 1)}Q12 21.6 ${P(9, -1)}L${P(8, -1)}C${P(7, -1)} ${P(6, -1)} ${P(5, -1)}V8.7C${P(3, -1)} ${P(2, -1)} ${P(1, -1)}L${P(0, -1)}Q12 2.4 ${P(0, 1)}Z`;
};
/** Lỗ ren: hẹp lại, lệch về mé mặt trước đang quay tới, khuất hẳn khi thấy cạnh. no: nới ra bằng nửa nét (bản tô); it: bề ngang ít nhất (Fill Duo giữ một vệt). */
const lo = (no = 0, it = 0) => ([g]) => {
  const q = g ? 0 : 1; // ngược chiều viền thì lỗ mới thủng
  const c = Math.cos(g * DO), a = Math.abs(c), hien = Math.min(1, Math.max(0, (a - 0.16) / 0.3));
  if (!hien && !it) return "";
  const rx = Math.max(it, 3 * a + no * (it ? a : 1)), ry = it ? 3 + no : 3 * (0.45 + 0.55 * hien) + no, x = 12 + 1.1 * Math.sin(2 * g * DO) * (it ? 1 : hien);
  return `M${s(x - rx, 2)} 12a${s(rx, 2)} ${s(ry, 2)} 0 1 ${q} ${s(2 * rx, 2)} 0a${s(rx, 2)} ${s(ry, 2)} 0 1 ${q}-${s(2 * rx, 2)} 0Z`;
};
/** quay: mốc góc quay quanh trục đứng (bội của 180 là về hình nghỉ); than: cả đai ốc ngả quanh góc nhọn dưới cùng. */
export const conQuay = (dur, { quay, than, nac = 12 }) => {
  const f = doc("tx", quay, dur), P = dangNe(dur, "q", (t) => [(((Math.round(f(t) / nac) * nac) % 180) + 180) % 180], [nac], { up: "than", tranh: Object.values(than) });
  const V = (k, c) => lopDang(P, vo, k, c), hai = (no) => (v) => vo(v) + lo(no)(v);
  return {
    spec: spec(dur, { ...P.bp, than: { o: "12 21.25", ...than } }, { tron: true }),
    ve: { outline: V("net") + lopDang(P, lo(), "net", 2), "outline-duo": mo(0.3, lopDang(P, hai(0), "mang", 2)) + lopDang(P, hai(0), "net"), fill: lopDang(P, hai(1), "dac"), "fill-duo": mo(0.4, V("dac", 2)) + lopDang(P, lo(1, 0.9), "mang") },
  };
};
export default {
  y: "Con quay: đai ốc đứng trên góc nhọn, vặn mình ngả ra lấy đà rồi bị búng quay trọn một vòng quanh trục đứng, hai lần quay cạnh mỏng dính, mỗi lần chao hẳn về một bên, rồi chậm lại, lật bật một cái và đứng yên",
  ...conQuay(940, {
    quay: "120S -24, 150L -24, 590S 384, 710S 340, 820S 364, 900S 360",
    than: { r: "120S -3.5, 150L -3.5, 300S 12, 430S -12, 580S 4, 705S -2, 820S 0", ty: "120S .5, 150L .5, 290O -1.3, 440S -1, 585F .6, 700S -.2, 800S 0" },
  }),
};
