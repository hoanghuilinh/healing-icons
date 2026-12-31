import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { theo } from "./pin-pen.mjs";
const TIM = "M5.708 18.9293c.184.0947.3987.0947.5827 0 .972-.4987 4.0413-2.3067 4.0413-5.2453.0053-1.2907-1.0547-2.3427-2.3693-2.3507-.7907.0093-1.5253.4013-1.964 1.048-.4387-.6453-1.1747-1.0373-1.964-1.048-1.3133.008-2.3733 1.0587-2.3693 2.3507 0 2.94 3.0707 4.7467 4.0413 5.2453Z";
const TIMP = "M18.292 18.9293c-.184.0947-.3987.0947-.5827 0-.972-.4987-4.0413-2.3067-4.0413-5.2453-.0053-1.2907 1.0547-2.3427 2.3693-2.3507.7907.0093 1.5253.4013 1.964 1.048.4387-.6453 1.1747-1.0373 1.964-1.048 1.3133.008 2.3733 1.0587 2.3693 2.3507 0 2.94-3.0707 4.7467-4.0413 5.2453Z";
const CANG = "M1.776 12.964L3.928 6.768C4.5227 5.1107 6.532 4.4733 7.9733 5.4867", CANGP = "M22.224 12.964L20.072 6.768C19.4773 5.1107 17.468 4.4733 16.0267 5.4867", CAU = "M13.72 14.3507c-.144-.7827-.8573-1.3507-1.72-1.3507-.8627 0-1.5773.568-1.72 1.3507";
const dac = (p, d) => `<path data-color="color-2" data-part="${p}" style="fill:var(--hi-c2,currentColor);stroke:var(--hi-c2,currentColor)" stroke-width="2" stroke-linejoin="round" d="${d}"/>`;
const dacDen = (p, d) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="2" stroke-linejoin="round" d="${d}"/>`;
const vien = (p, d) => `<path data-part="${p}" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="${d}"/>`;
/** Một bên kính: tròng tim co giãn quanh đúng chỗ nối cầu kính nên cầu luôn liền, bản lề càng kính bám theo mép tròng. tim: { sx, sy, r }, cang: góc gập (dương là gập vào trong); viết cho bên trái, phai = true thì soi gương. */
export const benKinh = (dur, tim, cang, phai = false) => {
  const g = (x) => (phai ? 24 - x : x), dau = (s) => (phai ? s.replace(/([OGFLPS]) (-?)([\d.]+)/g, (_, e, a, n) => `${e} ${a || +n === 0 ? "" : "-"}${n}`) : s);
  const T = { o: `${g(10.32)} 14.2`, ...tim, r: dau(tim.r) }, M = theo(dur, T), B = [g(1.776), 12.964], n = Math.round(dur / 12);
  const doc = (i) => Array.from({ length: n - 1 }, (_, k) => { const t = (dur * (k + 1)) / n; return `${t.toFixed(1)}L ${(M(t)(B)[i] - B[i]).toFixed(4)}`; }).join(", ") + `, ${dur}L 0`;
  return { [phai ? "timp" : "tim"]: T, [phai ? "cangp" : "cang"]: { o: B.join(" "), tx: doc(0), ty: doc(1), r: dau(cang) } };
};
export default {
  y: "Hai càng kính choãi nhẹ rồi gập vào, hai tròng tim thót lại; càng trái bật ra cùng lúc tim trái đập phồng, một nhịp sau tới càng phải và tim phải, cầu kính giữ liền hai tròng",
  spec: spec(980, {
    ...benKinh(980, { sx: "130O 1.03, 310G .86, 335L .86, 440O 1.05, 480L 1.05, 610G .96, 760G 1", sy: "130O 1.03, 310G .84, 335L .84, 440O 1.2, 480L 1.2, 610G .95, 760G 1", r: "310G 0, 440O 3, 480L 3, 640G 0" }, "130O -6, 310G 12.5, 340L 12.5, 455O -7, 500L -7, 650G 2, 790G 0"),
    ...benKinh(980, { sx: "130O 1.03, 310G .86, 455L .86, 560O 1.05, 600L 1.05, 730G .97, 870G 1", sy: "130O 1.03, 310G .84, 455L .84, 560O 1.2, 600L 1.2, 730G .95, 870G 1", r: "440G 0, 560O 3, 600L 3, 760G 0" }, "130O -6, 310G 12.5, 460L 12.5, 575O -7, 620L -7, 770G 2, 900G 0", true),
  }, { tron: true }),
  ve: {
    outline: net("cang", CANG, 2) + net("cangp", CANGP, 2) + net("cau", CAU, 2) + net("tim", TIM) + net("timp", TIMP),
    "outline-duo": mang("tim", TIM, 2, 'opacity=".3"') + mang("timp", TIMP, 2, 'opacity=".3"') + net("cang", CANG) + net("cangp", CANGP) + net("cau", CAU) + net("tim", TIM) + net("timp", TIMP),
    fill: net("cang", CANG, 2) + net("cangp", CANGP, 2) + net("cau", CAU) + vien("tim", TIM) + vien("timp", TIMP),
    "fill-duo": mo(0.4, dac("tim", TIM), dac("timp", TIMP), net("cau", CAU, 2)) + khoet(dacDen("tim", TIM) + dacDen("timp", TIMP), net("cang", CANG) + net("cangp", CANGP), "c"),
  },
};
