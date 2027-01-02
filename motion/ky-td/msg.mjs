import { spec, tach } from "./_td.mjs";
import goc from "../ky/msg.mjs";
import { roi } from "./_vien.mjs";
// Kéo dài theo đường chéo (trục đuôi) e lần rồi xoay thêm g độ, tách thành r, k, sx, sy.
const cheo = (moc) => { const M = moc.map(([t, c, e, g]) => { const p = (e + 1 / e) / 2, q = (1 / e - e) / 2, a = (g * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a), m = tach(C * p - S * q, S * p + C * q, C * q - S * p, S * q + C * p); return [`${t}${c}`, m]; }); return Object.fromEntries(["r", "k", "sx", "sy"].map((k) => [k, M.map(([t, m]) => `${t} ${+m[k].toFixed(3)}`).join(", ")])); };
export default {
  y: "Tin nhắn nhún về mũi đuôi rồi đạp đuôi bắn vút chéo ra ngoài góc trên phải, thân dài ra như vừa được gửi, vòng qua trên cao rồi rơi xuống đậu trên chóp đuôi, bẹp nhẹ và đứng yên",
  spec: spec(960, {
    root: { o: "1.8667 22.2667", ...cheo([["130S", "", 0.94, 0], ["250S", "", 1.07, 4], ["370S", "", 1.02, 10], ["500S", "", 1, -8], ["640S", "", 1, -4], ["715S", "", 0.94, 3], ["820G", "", 1.02, -1], ["920G", "", 1, 0]]), tx: "130L 0, 340S 2.9, 400S 3.1, 530S .5, 640G 0", ty: `130L 0, 340S -3.1, 440S -3.9, ${roi(440, 640, -3.9, 0)}` },
  }),
  ve: goc.ve,
};
