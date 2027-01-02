import { spec, net, mang, mo } from "./_dung.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
import { khung } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Lưỡi chém là một dây cung: hai đầu luôn chạy trên chính vòng tròn, nằm trong bộ phận của vòng nên vòng méo, dời thì đầu vạch vẫn bám =====
const R = 9.6667, D = Math.PI / 180, n = (x) => `${+x.toFixed(2)}`, VONG = `M${12 - R} 12a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0Z`;
// Ba mảng gốc của hai bản Fill, để hình nghỉ trùng từng điểm ảnh.
const DAC = "M12 22.6667c-5.8813 0-10.6667-4.7853-10.6667-10.6667S6.1187 1.3333 12 1.3333s10.6667 4.7853 10.6667 10.6667-4.7853 10.6667-10.6667 10.6667Zm0-19.3333c-4.7787 0-8.6667 3.888-8.6667 8.6667s3.888 8.6667 8.6667 8.6667 8.6667-3.888 8.6667-8.6667-3.888-8.6667-8.6667-8.6667Z", VACH = "M4.4577 18.1274L18.1162 4.4689L19.5304 5.8832L5.8719 19.5416Z", VACH4 = "M5.1641 19.836C4.9083 19.836 4.6524 19.7384 4.4571 19.5431 4.0664 19.1524 4.0664 18.5196 4.4571 18.1291L18.1172 4.4689C18.5079 4.0783 19.1407 4.0783 19.5312 4.4689 19.9217 4.8596 19.9219 5.4924 19.5312 5.8829L5.8711 19.5431C5.6757 19.7384 5.42 19.836 5.1641 19.836Z";
const nghi = (k, d) => k.replace(/data-part="l0" d="[^"]*"/, `data-part="l0" style="fill:${k.includes("--hi-c2") ? "var(--hi-c2,currentColor)" : "currentColor"};stroke:none" d="${d}"`);
/** [a, b]: đầu trên phải, đầu dưới trái đã chạy bao nhiêu độ dọc vòng (dương là chém xuống phía dưới phải). */
const vach = ([a, b]) => { if (!a && !b) return "M5.164 18.836 18.824 5.176"; const P = (g) => `${n(12 + R * Math.cos(g * D))} ${n(12 + R * Math.sin(g * D))}`; return `M${P(135 - b)}L${P(-45 + a)}`; };
/** dau, duoi: mốc hai đầu vạch (độ); day: vòng bị đẩy chéo xuống phải (mỗi trục); meo: vòng giãn theo hướng chém, hẹp hướng kia. */
export const chem = (dur, { dau, duoi, day, meo }) => {
  const [A, B, V, M] = [dau, duoi, day, meo].map((m) => doc("tx", m, dur)), P = dangNe(dur, "l", giuNac(dur, (t) => [A(t), B(t)], [1.8, 1.8]), [0.1, 0.1], { up: "vong", tranh: [day, meo] });
  const f = (t) => { const e = M(t), a = 1 + e * 0.06, b = e * 1.06, z = tach(a, b, b, a); return { tx: V(t), ty: V(t), ...z }; }, L = (c) => lopDang(P, vach, "net", c), v = net("vong", VONG);
  return { spec: spec(dur, { ...P.bp, vong: khung(dur, "12 12", undefined, f) }, { tron: true }), ve: { outline: L(2) + v, "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + L(1) + v, fill: nghi(L(2), VACH) + mang("vong", DAC), "fill-duo": mo(0.4, nghi(L(2), VACH4)) + mang("vong", DAC) } };
};
export default {
  y: "Lưỡi chém: vạch rướn ngược lên một chút rồi bổ xuống, đầu trên đi trước, đầu dưới theo sau, hai đầu trượt sát trên vòng tới gần mép dưới phải thì khựng, vòng bị giật theo nhát chém méo nhẹ rồi tròn lại, vạch dội về chỗ cấm",
  ...chem(880, {
    dau: "120S -11, 130L -11, 290S 36, 345L 36, 520S -8, 680S 3, 800S 0", duoi: "130S -9, 152L -9, 315S 31, 360L 31, 540S -7, 700S 2.5, 810S 0",
    day: "130S -.35, 285L -.2, 355O 1.1, 395L 1.1, 560S -.4, 720S 0", meo: "285L 0, 345O .055, 385L .055, 480S -.05, 590S .02, 700S 0",
  }),
};
