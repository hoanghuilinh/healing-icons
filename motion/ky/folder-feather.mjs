import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { tai, netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { diemTheo, dauNet, rai } from "./file-clip.mjs";
import { YEN, DONG } from "./file-pointer.mjs";
import { longViet } from "./file-feather.mjs";
// ===== Bìa hồ sơ khuyết góc dưới phải, dùng chung cho folder-feather, folder-music, folder-pointer =====
// Lúc nghỉ là nét gốc (yen), lúc động là ba nét dài hết cỡ mà đầu nét né vật: lưng (lungp), mặt trước chạy sang phải (phai), mặt trước chạy theo mép trái rồi đáy (duoi).
export const LUNG = "M3 11.6667V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667H8.268C9.0773 3.6667 9.8413 4.0333 10.348 4.664L11.152 5.6667H18.3333C19.8067 5.6667 21 6.86 21 8.3333", MIENG = "C20.776 9.9947 19.676 9 18.3333 9H5.6667C4.1933 9 3 10.1947 3 11.6667V17.6667C3 19.1387 4.1933 20.3333 5.6667 20.3333H";
export const NL = LUNG + "V17", NP = "M12 9H18.3333C19.8067 9 21 10.1947 21 11.6667V17.6667C21 19.1387 19.8067 20.3333 18.3333 20.3333H15", ND = "M12 9H5.6667C4.1933 9 3 10.1947 3 11.6667V17.6667C3 19.1387 4.1933 20.3333 5.6667 20.3333H18.3333";
const KIN = "M5.6667 9H18.3333A2.6667 2.6667 0 0 1 21 11.6667V17.6667A2.6667 2.6667 0 0 1 18.3333 20.3333H5.6667A2.6667 2.6667 0 0 1 3 17.6667V11.6667A2.6667 2.6667 0 0 1 5.6667 9Z";
export const LUNGT = "M21 13.1253a1 1 0 0 1-1-1V8.3333C20 7.4147 19.252 6.6667 18.3333 6.6667H11.152a1 1 0 0 1-.78-.3747l-.804-1.0027a1.6533 1.6533 0 0 0-1.3-.6227H5.6667C4.748 4.6667 4 5.4147 4 6.3333v5.3333a1 1 0 0 1-2 0v-5.3333A3.6707 3.6707 0 0 1 5.6667 2.6667h2.6013c1.1173 0 2.16.5 2.86 1.372l.504.628h6.7013a3.6707 3.6707 0 0 1 3.6667 3.6667v3.792a1 1 0 0 1-1 1";
const TRUOCT = "M5.6667 8h12.6667a3.6667 3.6667 0 0 1 3.6667 3.6667v6A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667v-6A3.6667 3.6667 0 0 1 5.6667 8";
const LUNGD = "M5.6667 2.6667A3.6667 3.6667 0 0 0 2 6.3333V8.6667h.1067v4h19.7867v-4h.1067v-.3333a3.6667 3.6667 0 0 0-3.6667-3.6667H11.632l-.504-.6293A3.6667 3.6667 0 0 0 8.268 2.6667z", MATD = "M2 8.6667h20v9A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667z";
/** Ba nét của bìa cứng liền khối né vật. than: động tác cả bìa; lung, phai: chỗ hai đầu nét bên phải lúc nghỉ, duoi: đầu nét đáy lúc nghỉ; ho(t): khoảng hở quanh vật như dauNet của file-clip. */
export const biaHo = (dur, { than, lung, phai, duoi, ho, khe, v }) => {
  const mot = (duong, dau) => ({ ...dauNet(dur, { than, duong, dau, ho, khe, v }), op: DONG(dur) });
  return { than, yen: { o: than.o, up: "than", op: YEN(dur) }, lungp: mot(NL, lung), phai: mot(NP, phai), duoi: mot(ND, duoi) };
};
/** Bốn style. goc: nét gốc lúc nghỉ [lưng, mặt trước]; ho, hoN, hoD: khoảng hở đi theo vật ở Fill, nền Outline Duo, Fill Duo; L, T: tên bộ phận của lưng và mặt trước khi hai phần động riêng. */
export const veBia = ({ goc, ho, hoN = ho, hoD = ho, L = "than", T = "than", nl = NL, lungT = LUNGT }, dau) => {
  const vien = goc.map((d) => net("yen", d)).join("") + net("lungp", chia(nl), 1, AN) + net("phai", chia(NP), 1, AN) + net("duoi", chia(ND), 1, AN);
  return {
    outline: vien + dau(2, "outline"),
    "outline-duo": khoet(hoN, mang(T, KIN, 2, 'opacity=".3"')) + vien + dau(1, "outline-duo"),
    fill: khoet(ho, mang(L, lungT) + mang(T, TRUOCT)) + dau(2, "fill"),
    "fill-duo": khoet(hoD, mang(T, MATD, 2, 'opacity=".4"')) + khoet(hoD + den(T, MATD), mang(L, LUNGD), "b") + dau(1, "fill-duo"),
  };
};
// ===== Lông vũ =====
const LONG = "M14.3333 23C14.3333 23 15.2427 15.012 23 14.3333C21.0933 16.5867 23 21 18 21", LONGN = "M23.0172 14.3152C20.7253 16.4068 24.0631 22.4592 14.9624 20.6791 17.0985 15.094 21.5264 14.3375 23.0172 14.3152Z";
const LONGT = "M23.8881 13.8733C23.702 13.514 23.3321 13.3024 22.9129 13.3375 14.4403 14.0791 13.3504 22.7991 13.34 22.8869 13.2774 23.4357 13.672 23.9312 14.2203 23.9937 14.2593 23.9983 14.2971 24.0003 14.3348 24.0003 14.8361 24.0003 15.2684 23.624 15.3269 23.1136 15.3328 23.062 15.3651 22.8052 15.4504 22.4153 15.5668 21.8524 16.0417 20.0211 17.1043 18.8128 17.1043 18.8128 16.6668 20.5211 16.938 22.0003H18.0001C22.0665 22.0003 22.5587 19.3531 22.9181 17.4201 23.0952 16.4696 23.2619 15.5725 23.7632 14.9793 24.0249 14.6701 24.0743 14.2333 23.8881 13.8733Z";
// Mép bìa khuyết dọc sống lông, đi theo lông; phía sau lông mở hẳn ra ngoài bìa.
const MEP = "M11.5987 21.3333C12.4707 17.6947 15.4 12.3867 22 11.448", MEP_DAI = [[10.6, 25.5], ...rai(MEP, 0.4), [31, 10.2]], NGOAI = "L31 10V36H10.6L10.6 25.5Z";
/** Lông viết (longViet của file-feather) cộng bìa cứng né lông và nét mực. */
export const biaViet = (dur, o, { hoR, ...them }) => {
  const L = longViet(dur, o, them), M = diemTheo(dur, L.bp.long), P = [...L.muc.matchAll(/([\d.]+) ([\d.]+)/g)].map((m) => [+m[1], +m[2]]), D = track("d", L.bp.muc.d, dur), O = track("op", L.bp.muc.op, dur);
  const dai = [0]; P.slice(1).forEach((q, i) => dai.push(dai[i] + Math.hypot(q[0] - P[i][0], q[1] - P[i][1])));
  const thay = (t) => { if (tai(O, t) < 0.5) return []; const d = tai(D, t) * 1.01, a = Math.max(0, -d) * dai.at(-1), b = Math.min(1, 1 - d) * dai.at(-1); return P.filter((_, i) => dai[i] >= a - 0.3 && dai[i] <= b + 0.3); };
  const ho = (t) => { const m = thay(t); return [{ d: MEP_DAI.map(M(t)), r: 0 }, ...(m.length ? [{ d: m, r: 2.45 }] : [])]; };
  return { bp: { ho: { o: "11.5987 21.3333", up: "long", r: hoR }, long: L.bp.long, muc: L.bp.muc, ...biaHo(dur, { than: them.than, lung: [21, 11.2867], phai: [20.9613, 11.2867], duoi: [10.8227, 20.3333], ho, khe: 0.4 }) }, muc: L.muc };
};
// Bản Fill dùng khoảng hở riêng (ho): lúc bìa chúc, đầu phải của nó hạ theo để vai phải lưng bìa không bị cắt thành mũi nhọn.
export const veBiaLong = (muc) => {
  const M = (w) => netDen("muc", muc, w, AN), m = net("muc", muc, 1, AN);
  return veBia({
    goc: [LUNG + "V11.2867", "M20.9613 11.2867" + MIENG + "10.8227"], ho: den("ho", MEP + NGOAI) + M(4.4),
    hoN: den("long", "M10.9 23.3L11.8098 20.3333C12.0774 19.4905 12.5549 18.4728 13.1569 17.4257C14.5271 15.0428 16.9661 12.4891 20.9993 11.6074L31 9.5V36H10.9Z") + M(4),
    hoD: den("long", "M12.5 25.4L13.6855 21.3333C14.394 18.8992 16.4437 14.3701 22 13.4521L31 12V36H12.5Z") + M(3.8),
  }, (c, s) => m + (/fill/.test(s) ? mang("long", LONGT, c) : (c === 1 ? mang("long", LONGN, 2, 'opacity=".3"') : "") + net("long", LONG, c)));
};
const DUR = 940, B = biaViet(DUR, { x: 8.8, rong: 5.7, cao: 0.75, song: 1, goc: [0, 0], T0: 180, T1: 560, dau: [[2, "L", -0.14, -0.14, 0], [95, "O", -2, -1.5, 0]], dat: "G", thu: [575, 625], ve: [[635, "G", 1.15, -0.5, 0], [800, "G", -0.35, -0.1, 0], [880, "G", -0.14, -0.14, 0], [DUR - 3, "L", -0.14, -0.14, 0], [DUR - 1, "L", 0, 0, 0]] }, {
  nang: 0.35, k: "180L 0, 300S -5, 480S 5, 640S 4, 790S 0", r: "95O 7, 180L 7, 370S 1.5, 550S -8.5, 640S -8, 800G 1, 880G 0",
  // Bìa cứng tựa góc dưới trái, càng viết sang phải càng bị tì chúc xuống, nhấc bút thì bật lại.
  hoR: "0L 0, 330L 0, 480S 5, 625L 5, 760G 0",
  than: { o: "3 21.3333", r: "180L 0, 270S -1.2, 570S 4.8, 625L 4.8, 780G -1.3, 890G 0" },
});
export default {
  y: "Lông vũ nhấc sang trái, đặt ngòi rồi lượn một nét cong sang phải, thân lông võng theo, tấm bìa cứng tựa góc trái bị tay viết tì cho chúc hẳn vai phải xuống, lông nhấc về thì bìa bật ngửa lại chỗ cũ",
  spec: spec(DUR, B.bp, { tron: true }),
  ve: veBiaLong(B.muc),
};
