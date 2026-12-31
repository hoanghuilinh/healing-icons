import { spec, mang, den } from "./_dung.mjs";
import { vuong } from "./chat-bubble-quote.mjs";
const X = [7.3333, 12, 16.6667], MO = [1, 0.75, 0.5];
/** Chấm bán kính 1,3333 tâm (x, y). */
export const cham = (x, y) => `M${x} ${+(y + 1.3333).toFixed(4)}c-.736 0-1.3333-.5987-1.3333-1.3333s.5973-1.3333 1.3333-1.3333 1.3333.5987 1.3333 1.3333-.5973 1.3333-1.3333 1.3333Z`;
/** Ba chấm c1, c2, c3 độ mờ 1, .75, .5 như hình gốc; bản Fill là ba lỗ l1, l2, l3 (độ mờ riêng vì lỗ gốc khoét hẳn). */
export const baCham = (y) => ({ phu: (c) => X.map((x, i) => mang(`c${i + 1}`, cham(x, y), c, i ? `opacity="${MO[i]}"` : "")).join(""), lo: X.map((x, i) => den(`l${i + 1}`, cham(x, y))).join("") });
/** Đốm sáng chạy qua: lúc `t` chấm to `to` lần và sáng hẳn, trước đó nhỏ và tối, sau đó tắt dần. nen: độ mờ lúc nghỉ. */
export const sang = (x, y, nen, t, { to = 1.65, nho = 0.9, toi = 0.4, tat = 0.55, dau = 110, qua = 125, het = 800 } = {}) => {
  const v = (a) => +(a / nen).toFixed(4), cho = Math.max(dau + 10, t - qua + 20); // chấm sau đợi chấm trước bắt đầu xẹp để hai chấm to không chạm nhau
  return {
    o: `${x} ${y}`, up: "than",
    s: `${dau}G ${nho}, ${cho}L ${nho}, ${t}G ${to}, ${t + 25}L ${to}, ${t + 25 + qua}G .9, ${het - 60}G 1.05, ${het + 40}G 1`,
    op: `0L 1, ${dau}G ${v(toi)}, ${cho}L ${v(toi)}, ${t - 20}G ${v(1)}, ${t + 35}L ${v(1)}, ${t + 35 + qua}G ${v(tat)}, ${het}G 1`,
  };
};
export const baSang = (y, luc, chon) => Object.fromEntries(X.flatMap((x, i) => [[`c${i + 1}`, sang(x, y, MO[i], luc[i], chon)], [`l${i + 1}`, sang(x, y, 1, luc[i], chon)]]));
export default {
  y: "Ba chấm mờ và nhỏ đi, rồi một đốm sáng chạy từ trái sang phải, tới chấm nào chấm đó phồng to sáng rực rồi dịu lại, bong bóng hít vào nở ra theo rồi thở xẹp về",
  spec: spec(880, {
    ...baSang(10.6667, [240, 365, 490]),
    than: { o: "3 21.6667", sx: "120G 1.02, 490G 1.055, 540L 1.055, 700G .99, 840G 1", sy: "120G .94, 490G 1.08, 540L 1.08, 700G .98, 840G 1" },
  }),
  ve: vuong(baCham(10.6667)),
};
