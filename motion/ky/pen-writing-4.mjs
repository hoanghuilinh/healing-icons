import { spec, net, mang, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { DU, yenDong } from "./chats.mjs";
import { chia } from "./link-2-slash.mjs";
import { doc } from "./pen-writing.mjs";
import { dao, duongMuc, khuc, veKhuc } from "./pen-writing-3.mjs";
const DUONG = "M5.114 13.6667H4.3333C3.2293 13.6667 2.3333 14.5627 2.3333 15.6667C2.3333 16.7707 3.2293 17.6667 4.3333 17.6667H19.6667C20.7707 17.6667 21.6667 18.5627 21.6667 19.6667C21.6667 20.7707 20.7707 21.6667 19.6667 21.6667H17";
const BUT = "M9 13.6667C9 13.6667 12.1117 13.5549 13.212 12.4547L19.712 5.9547C20.5404 5.1263 20.5404 3.7831 19.712 2.9547C18.8836 2.1263 17.5404 2.1263 16.712 2.9547L10.212 9.4547C9.1745 10.4921 9 13.6667 9 13.6667Z";
const BUTF = "M9.1147 14.552C9.6347 14.544 12.3067 14.4413 13.4893 13.2587L20.4893 6.2587C21.6133 5.1333 21.6133 3.3027 20.4893 2.1773C19.3973 1.088 17.496 1.0893 16.408 2.1773L9.408 9.1787C8.2253 10.36 8.124 13.016 8.1147 13.536C8.1107 13.8067 8.216 14.068 8.408 14.2587C8.596 14.4467 8.8507 14.552 9.1147 14.552Z";
const BUTD = "M16.4075 2.1782C17.534 1.0517 19.3619 1.0517 20.4884 2.1782C21.6149 3.3047 21.6149 5.1326 20.4884 6.2591L13.4884 13.2591C13.0991 13.6484 12.592 13.8923 12.1414 14.0529C11.6768 14.2185 11.1848 14.3259 10.7517 14.3968C10.3149 14.4684 9.9145 14.5068 9.6243 14.5275C9.198 14.5579 8.7364 14.588 8.4075 14.2591C8.078 13.9296 8.1088 13.4693 8.1392 13.0423C8.1598 12.7521 8.1982 12.3517 8.2698 11.9149C8.3408 11.4818 8.4481 10.9898 8.6137 10.5252C8.7743 10.0746 9.0182 9.5675 9.4075 9.1782L16.4075 2.1782Z";
const TOI = chia(DUONG), NGUOC = veKhuc(dao(khuc(TOI))), CU = duongMuc(TOI), MOI = duongMuc(NGUOC);
/** Bút chạy hết con đường. chay: [bắt đầu, xong]; cuon: nét cũ cuộn lại về phía ngòi nghỉ [từ, tới]; x, y: ngòi lúc bay tới đầu đường và lúc bay về (quanh chỗ nghỉ); r: độ ngả. */
export const chayDuong = (dur, { chay: [c0, c1], cuon: [o0, o1], x, y, r, lui = 0.4, mu = 1.35 }) => {
  const X = doc(dur, x), V = doc(dur, y), op = yenDong(dur), di = (t) => { const u = Math.min(1, Math.max(0, (t - c0) / (c1 - c0))); return MOI.L * (0.55 * u + 0.45 * u * u * (3 - 2 * u)); };
  const N = (t) => (t > c0 && t < c1 ? MOI.tai(di(t)).map((v, i) => v - [9, 13.6667][i]) : [X(t), V(t)]);
  return {
    but: { ...khung(dur, "9 13.6667", undefined, (t) => ({ tx: N(t)[0], ty: N(t)[1] })), r }, yen: { o: "12 12", op: op.yen },
    cu: { ...khung(dur, "12 12", undefined, (t) => ({ d: CU.d(CU.L * (1 - Math.min(1, Math.max(0, (t - o0) / (o1 - o0))) ** mu)) })), op: `0L 0, 1L 1, ${o1 - 1}L 1, ${o1}L 0` },
    moi: { ...khung(dur, "12 12", undefined, (t) => ({ d: MOI.d(t < c1 ? di(t) - lui : t < c1 + 34 ? MOI.L - lui * (1 - (t - c1) / 34) : MOI.L) })), op: `0L 0, ${c0 + 8}L 0, ${c0 + 9}L 1, ${dur - 3}L 1, ${dur - 2}L 0` },
  };
};
const muc = (c) => net("yen", DUONG, c) + net("cu", TOI + DU, c, AN) + net("moi", NGUOC + DU, c, AN);
const DUR = 1000;
export default {
  y: "Nét cũ cuộn lại, bút nhảy xuống cuối đường rồi lái một mạch qua hai khúc cua như xe đua, thân bút ngả vào từng cua, mực trải ra sau ngòi, tới đầu trên thì nhấc lên về chỗ",
  spec: spec(DUR, chayDuong(DUR, {
    chay: [195, 600], cuon: [16, 166], mu: 1.1,
    x: "70S .5, 195G 8, 599L 8, 600L -3.886, 770G .5, 900G 0", y: "70S -.3, 195G 8, 599L 8, 600L 0, 680O -1.2, 780G .2, 900G 0", r: "70S 5, 195G -54, 275S -70, 420S -48, 510S -15, 560S -5, 690S 7, 790S -1.5, 900G 0",
  }), { tron: true }),
  ve: {
    outline: muc(2) + net("but", BUT),
    "outline-duo": mang("but", BUT, 2, 'opacity=".3"') + muc(1) + net("but", BUT),
    fill: mang("but", BUTF) + muc(2),
    "fill-duo": mang("but", BUTD, 2, 'opacity=".4"') + muc(1),
  },
};
