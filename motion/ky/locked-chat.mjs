import { spec, track, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { hopDong, hopNet, hopRuot, hopTo } from "./message.mjs";
export const HOP = { x0: 3.6667, x1: 20.3333, y0: 6.3333, y1: 18.3333, r: 2.3333, xa: 7.6667, xb: 12, dinh: [7.6667, 21.6667] };
const NET = "M18 6.3333H6C4.7113 6.3333 3.6667 7.378 3.6667 8.6667V16C3.6667 17.2887 4.7113 18.3333 6 18.3333H7.6667V21.6667L12 18.3333H18C19.2887 18.3333 20.3333 17.2887 20.3333 16V8.6667C20.3333 7.378 19.2887 6.3333 18 6.3333Z";
const KHOI = "M18 5.3333H6c-1.8379 0-3.3333 1.4955-3.3333 3.3333v7.3333c0 1.8379 1.4955 3.3333 3.3333 3.3333h.6667v2.3333c0 .3808.2161.7285.558.8972.1407.0691.2917.1028.442.1028.2161 0 .4316-.0703.61-.2077l4.0632-3.1256h5.6601c1.8379 0 3.3333-1.4955 3.3333-3.3333v-7.3333c0-1.8379-1.4955-3.3333-3.3333-3.3333Z";
const CANG = "M9 6.3333V4.6458C9 3.0005 10.3339 1.6667 11.9792 1.6667C13.6245 1.6667 14.9584 3.0005 14.9584 4.6458V6.3333";
// Hai dòng chữ: nét dài gắn đầu trái, thấy bao nhiêu do d; đoạn phụ sau cùng chỉ để nới khung bao, không bao giờ vẽ tới.
const DONG = [["c1", 10.3333, 8.6667], ["c2", 14.3333, 6.6667]], THEM = 6, DU = "h2v2h-2v-4", L = (l) => l + THEM + 10;
const chuYen = DONG.map(([, y, l]) => `M7.6667 ${y}H${+(7.6667 + l).toFixed(4)}`).join("");
const chuDong = (f) => DONG.map(([n, y, l]) => f(n, `M7.6667 ${y}h${+(l + THEM).toFixed(4)}${DU}`)).join("");
const chu = (c) => net("yen", chuYen, c) + chuDong((n, d) => net(n, d, c, AN));
const lo = (p, d, them = "") => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}" ${them}/>`;
const loChu = lo("yen", chuYen) + chuDong((n, d) => lo(n, d, AN));
// Fill Duo: càng dừng ở mép trên thân, không chồng lên mảng nhạt.
const cheThan = den("yen", KHOI) + hopTo(HOP).replaceAll("currentColor", "#000");
/** f: { T, B, L, P } của thân, than: chuyển động cả khối, cang: { r, ty }, dai: [độ dài hai dòng chữ]. */
export const khoaChat = (dur, { than, f, cang, dai }) => {
  const T = track("ty", f.T, dur), B = track("ty", f.B, dur), op = yenDong(dur);
  const dong = ([n, y, l], i) => { const D = track("ty", dai[i], dur), k = (18.3333 - y) / 12; return [n, { ...khung(dur, `7.6667 ${y}`, "than", (t) => ({ ty: tai(T, t) * k + tai(B, t) * (1 - k), d: (1 - (l + tai(D, t)) / L(l)) / 1.01 })), op: op.dong }]; };
  const C = track("ty", cang.ty, dur), R = track("r", cang.r, dur);
  return { ...hopDong(dur, HOP, than, f), ...Object.fromEntries(DONG.map(dong)), cang: khung(dur, "14.9584 6.3333", "than", (t) => ({ ty: tai(T, t) + tai(C, t), r: tai(R, t) })) };
};
const DUR = 920;
export default {
  y: "Bong bóng là thân ổ khoá: nhún xuống cho càng trên đầu bật mở toang, càng sập mạnh xuống ấn cả bong bóng lún bẹp, hai dòng chữ co rụt lại như bị giấu đi rồi mới dám chạy ra",
  spec: spec(DUR, khoaChat(DUR, {
    than: { o: "7.6667 21.6667", r: "120L 0, 290O 1.5, 385L 1.5, 470F 0, 560O -2, 720G .5, 840G 0", tx: "120L 0, 290O 0" },
    f: { T: "125O 1.6, 290O 1.3, 385L 1.3, 470F 1.3, 545O 3.6, 580L 3.6, 720G -.3, 850G 0", B: "125O .6, 290O 0, 470L 0, 545O 1.3, 580L 1.3, 720G 0", L: "470L 0, 545O -.8, 580L -.8, 720G .2, 850G 0", P: "470L 0, 545O .8, 580L .8, 720G -.2, 850G 0" },
    cang: { r: "110G 0, 300P 42, 385L 40, 470F 0", ty: "110L 0, 470L 0" },
    dai: ["110L 0, 290O .3, 470L .3, 575O -6.4, 640L -6.4, 800G .4, 880G 0", "110L 0, 290O .3, 470L .3, 605O -5, 670L -5, 830G .4, 895G 0"],
  }), { tron: true }),
  ve: {
    outline: net("yen", NET) + hopNet(HOP) + net("cang", CANG) + chu(2),
    "outline-duo": mo(0.3, mang("yen", NET, 2), hopRuot(HOP, 2)) + net("yen", NET) + hopNet(HOP) + net("cang", CANG) + chu(1),
    fill: net("cang", CANG, 2) + khoet(loChu, mang("yen", KHOI) + hopTo(HOP)),
    "fill-duo": mo(0.4, mang("yen", KHOI, 2), hopTo(HOP, 2)) + khoet(cheThan, net("cang", CANG), "c") + chu(1),
  },
};
