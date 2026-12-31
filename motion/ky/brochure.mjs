import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
const DO = 180 / Math.PI, G = 8.3333, L0 = Math.hypot(6.3903, 5.3072);
/** Tờ gấp ba mặt. ngang, doc: mép phải của tờ trước dời theo hai chiều khi tờ trước xoay quanh nếp gấp trái (x = 8,3333); sau: tờ sau trượt ngang.
 * Nét viền của tờ trước ghép từ gáy, hai cạnh quay, mép phải trượt và bốn góc bo, nên không mỏng đi khi tờ giấy lật. */
export const gapBa = (dur, { ngang, doc, sau, ...them }) => {
  const X = track("tx", ngang, dur), Y = track("ty", doc, dur), S = track("tx", sau, dur), x = (t) => tai(X, t), y = (t) => tai(Y, t), s = (t) => tai(S, t);
  // g: độ dốc của hai cạnh; góc bo quay nửa độ dốc quanh tâm bo, nên chỗ nối với cạnh nào cũng chỉ lệch một nửa.
  const g = (t) => Math.atan2(y(t), 9.3333 + x(t)), R = 1.3333, h = (t) => [R * Math.sin(g(t) / 2), R * (1 - Math.cos(g(t) / 2))];
  const canh = (oy, m) => khung(dur, `9.6667 ${oy}`, undefined, (t) => ({ tx: m * h(t)[0], ty: m * h(t)[1], r: g(t) * DO, sx: Math.hypot(y(t), 9.3333 + x(t)) / 9.3333 }));
  const bo = (cx, cy, m) => khung(dur, `${cx} ${cy}`, undefined, (t) => ({ tx: m * x(t), ty: m * y(t), r: (g(t) * DO) / 2 }));
  return {
    truoc: khung(dur, `${G} 14.6667`, undefined, (t) => { const a = 1 + x(t) / 12, b = y(t) / 12, sx = Math.hypot(a, b), g = Math.atan2(b, a) * DO; return { r: g, k: g, sx, sy: a / sx }; }),
    gay: khung(dur, "8.3333 14.6667", undefined, (t) => ({ tx: h(t)[1], ty: -h(t)[0] })), mep: khung(dur, "20.3333 14.6667", undefined, (t) => ({ tx: x(t) - h(t)[1], ty: y(t) + h(t)[0] })),
    tren: canh(7.6667, 1), day: canh(21.6667, -1), b1: bo(9.6667, 9, 0), b2: bo(19, 9, 1), b3: bo(19, 20.3333, 1), b4: bo(9.6667, 20.3333, 0),
    sau: { o: "9 9", tx: sau },
    giua: khung(dur, `${G} 7.6667`, undefined, (t) => ({ sx: 1 + s(t) / G })),
    cheo: khung(dur, "8.8204 7.9723", undefined, (t) => { const u = 6.3903 + s(t), l = Math.hypot(u, 5.3072) / L0; return { r: (Math.atan2(-5.3072, u) - Math.atan2(-5.3072, 6.3903)) * DO, s: Math.max(1, l), d: Math.max(0, 1 - l) / 1.01 }; }),
    ...them,
  };
};
const TRUOC = "M9.6667 7.6667H19a1.3333 1.3333 0 0 1 1.3333 1.3333V20.3333a1.3333 1.3333 0 0 1-1.3333 1.3333H9.6667a1.3333 1.3333 0 0 1-1.3333-1.3333V9a1.3333 1.3333 0 0 1 1.3333-1.3333Z";
const TRUOCT = "M19 22.6667H9.6667C8.3803 22.6667 7.3333 21.6197 7.3333 20.3333V9C7.3333 7.7136 8.3803 6.6667 9.6667 6.6667H19C20.2864 6.6667 21.3333 7.7136 21.3333 9V20.3333C21.3333 21.6197 20.2864 22.6667 19 22.6667Z";
const SAU = "M15.6667 15V3.6667c0-.7364-.5969-1.3333-1.3333-1.3333H5c-.7364 0-1.3333.5969-1.3333 1.3333V15c0 .7364.5969 1.3333 1.3333 1.3333H14", CHEO = "M8.8204 7.9723L15.2107 2.6651";
const D1 = "M12.3333 12.3333H16.3333", D2 = "M12.3333 17H16.3333", D1T = "M11.6667 12.3333H17", D2T = "M11.6667 17H17";
const che = (hinh, id) => khoet(den("truoc", TRUOC), hinh, id), sau = (c) => net("sau", SAU, c) + net("cheo", CHEO, c);
const vien = net("b1", "M9.6667 7.6667A1.3333 1.3333 0 0 0 8.3333 9") + net("b2", "M19 7.6667A1.3333 1.3333 0 0 1 20.3333 9") + net("b3", "M20.3333 20.3333A1.3333 1.3333 0 0 1 19 21.6667") + net("b4", "M8.3333 20.3333A1.3333 1.3333 0 0 0 9.6667 21.6667") + net("gay", "M8.3333 9V20.3333") + net("tren", "M9.6667 7.6667H19") + net("day", "M9.6667 21.6667H19") + net("mep", "M20.3333 9V20.3333");
export default {
  y: "Tờ gấp khép nhẹ lấy đà, rồi mặt trước xoay mở ra phía người xem quanh nếp gấp trái, mặt sau trượt sang trái theo sau, rồi mặt trước khép phập về và mặt sau trượt vào khớp lại",
  spec: spec(900, {
    root: { o: "12 12", ty: "150O .7, 200L .7, 410O -1.05, 470L -1.05, 620F .2, 760G 0" },
    ...gapBa(900, {
      ngang: "150O -.4, 200L -.4, 410O -4, 470L -4, 610F 0, 680O -.3, 800G 0", doc: "150O -1.2, 200L -1.2, 410O 2.2, 470L 2.2, 610F 0, 680O -.7, 800G 0",
      sau: "150O .8, 225L .8, 440O -2.2, 500L -2.2, 650F .4, 800G 0",
    }),
  }, { tron: true }),
  ve: {
    outline: che(sau(1), "s") + vien + net("truoc", D1, 2) + net("truoc", D2, 2),
    "outline-duo": khoet(den("truoc", TRUOC) + den("giua", "M8.3333 7.6667L15.3206 2.79L15.6667 2V14H8.3333Z"), mang("sau", SAU + "V3.6667Z", 2, 'opacity=".3"'), "n") + mang("truoc", TRUOC, 2, 'opacity=".3"') + che(sau(1), "s") + vien + net("truoc", D1) + net("truoc", D2),
    fill: khoet(den("truoc", "M9.9 9.3H18.8V20H9.9Z"), sau(2) + mang("giua", "M8.8204 7.9723L15.2107 2.6651L15.6667 3.6667V14H8.8204Z", 2), "s") + khoet(netDen("truoc", D1T) + netDen("truoc", D2T), mang("truoc", TRUOCT), "t"),
    "fill-duo": khoet(den("truoc", TRUOCT), mang("sau", "M14.3333 1.3333H5C3.7136 1.3333 2.6667 2.3803 2.6667 3.6667V15C2.6667 16.2864 3.7136 17.3333 5 17.3333H16.6667V3.6667C16.6667 2.3803 15.6197 1.3333 14.3333 1.3333Z", 2, 'opacity=".2"') + mang("giua", "M16.6667 14V3.6667c0-.6725-.2904-1.3119-.7963-1.7552-.3697-.3236-.9205-.3295-1.2981-.0163l-6.3907 5.3073c-.0165.0137-.026.0325-.0415.0472V14Z"), "s") + mang("truoc", TRUOCT, 2, 'opacity=".4"') + net("truoc", D1T) + net("truoc", D2T),
  },
};
