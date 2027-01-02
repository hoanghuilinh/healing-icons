import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
import { L, NUA, veNet } from "./v-shaped-arrow-down.mjs";
// ===== Lò xo lá: mỗi nhánh là một cung tròn dài đúng L, nét luôn dày 2 =====
const RAD = Math.PI / 180, s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1.");
/** a: nửa góc mở ngay chỗ gập thay đổi bao nhiêu độ; b: nhánh cong thêm bao nhiêu độ từ gốc tới ngọn (âm là ngọn quặp về sau, dương là ngọn vểnh ra). */
export const la = ([a, b]) => {
  const A = (NUA + a) * RAD, c = A + (b * RAD) / 2, l = Math.abs(b) < 1 ? L : (L * Math.sin((Math.abs(b) * RAD) / 2)) / ((Math.abs(b) * RAD) / 2), x = 15.6667 - l * Math.cos(c), y = l * Math.sin(c), R = L / (Math.abs(b) * RAD);
  const k = Math.abs(b) < 1 ? "L" : `A${s(R)} ${s(R)} 0 0 ${b < 0 ? 1 : 0} `;
  return `M${s(x)} ${s(12 - y)}${k}15.67 12${k}${s(x)} ${s(12 + y)}`;
};
/** a, b như trên; tx: cả lá thép chạy ngang. */
export const loXoLa = (dur, { a, b, tx }, nac = [1.2, 1.6]) => {
  const f = [a, b].map((m) => doc("tx", m, dur)), F = dangNe(dur, "v", giuNac(dur, (t) => f.map((g) => g(t)), nac), [0.1, 0.1], { up: "c", tranh: [tx] });
  return { spec: spec(dur, { c: { o: "12 12", tx }, ...F.bp }, { tron: true }), ve: veNet(F, la) };
};
export default {
  y: "Lá thép đàn hồi: hai nhánh bị ép cong quặp về sau thành một cánh cung, chỗ gập tròn hẳn lại, ghì một nhịp, rồi bật phăng sang phải, chỗ gập nhọn ra trước, hai ngọn vểnh ngược lên rung bần bật tắt dần",
  ...loXoLa(860, {
    a: "185S 27, 225L 27, 325S -15, 385S -5, 445S -11, 560S 2, 700S 0",
    b: "185S -68, 225L -68, 335S 40, 395S -12, 455S 24, 520S -10, 585S 9, 660S -4, 740S 0",
    tx: "185S -1.4, 225L -1.4, 335S 4.7, 395O 5.3, 455L 5.3, 690S -.35, 810G 0",
  }),
};
