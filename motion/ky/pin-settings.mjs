import { spec, net, den } from "./_dung.mjs";
import { veGhim } from "./pin-clock.mjs";
import { TRAI, haiNet, lienNet, theo } from "./pin-pen.mjs";
const RANG = (y) => `M18.3333 ${y - 4.3333}V${y - 3}M21.3975 ${y - 3.0641}L20.4547 ${y - 2.1213}M22.6667 ${y}H21.3333M21.3975 ${y + 3.0642}L20.4547 ${y + 2.1214}M18.3333 ${y + 4.3334}V${y + 3}M15.2692 ${y + 3.0642}L16.212 ${y + 2.1214}M14 ${y}H15.3333M15.2692 ${y - 3.0641}L16.212 ${y - 2.1213}`;
const VANH = (y) => `M18.3333 ${y + 2.6667}a2.6667 2.6667 0 1 0 0-5.3334a2.6667 2.6667 0 1 0 0 5.3334Z`;
// Góc khuyết lúc nghỉ có múi quanh từng răng: đi theo bánh răng nhưng không quay; một đĩa trơn (DIA) quay cùng bánh giữ khoảng hở khi bánh phồng, nên mép ghim không rung theo răng.
const MUI = "M30 11.0365H19C18.8021 11.0365 18.5505 11 18.3333 11C17.2969 11 16.3827 11.5251 15.8437 12.3242C14.9861 12.1578 14.0712 12.3686 13.362 12.9544L13.1484 13.1484C12.4162 13.8807 12.1432 14.8961 12.3268 15.8424C11.5264 16.3812 11 17.2959 11 18.3333C11 19.272 11.349 20.2049 12.0086 20.7729L12.2 22.9V26H30Z";
const MUIT = "M30 11.4645H19.9375C19.4736 11.1703 18.9233 11 18.3333 11C17.2969 11 16.3833 11.5255 15.8444 12.3246C14.8983 12.1406 13.8807 12.4151 13.1479 13.1479C12.4151 13.8807 12.1406 14.8983 12.3246 15.8444C11.5255 16.3833 11 17.2969 11 18.3333C11 19.3697 11.5255 20.2833 12.3246 20.8223C12.2393 21.2607 12.2525 21.7144 12.3641 22.148L12.8 24V26H30Z";
const MUID = "M30 10.5036H19.3319C19.0195 10.3933 18.6833 10.3333 18.3332 10.3333C17.2972 10.3333 16.3837 10.8587 15.8447 11.6575C14.8995 11.4738 13.8827 11.7477 13.1494 12.4798C12.4154 13.2128 12.1408 14.2311 12.3249 15.1775C11.5255 15.7164 10.9998 16.6303 10.9998 17.6667C10.9998 18.7032 11.5255 19.6169 12.3249 20.1559C12.2248 20.6704 12.2601 21.2061 12.4313 21.7057L13 23.4V26H30Z";
const BK = 6.4333, DIA = (y) => `M18.3333 ${y - BK}a${BK} ${BK} 0 1 0 0 ${2 * BK}a${BK} ${BK} 0 1 0 0-${2 * BK}Z`;
/** Bánh răng vặn ngược rồi quay trọn một vòng, tốc độ gần đều, mỗi khung dưới 15 độ (một phần ba bước răng). s, tx, ty: dãy mốc phồng và dời chỗ. Trả về bộ phận của ba style (rang quay, nen giữ góc khuyết) và lienNet cho hai nét ghim. */
export const banhGhim = (dur, than, { T0, T1, A = -16, B = 366, H = 0.1, ve, s, ...di }) => {
  const N = 26, toc = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - (1 - u) ** 2 / (2 * H) : u - H / 2) / (1 - H);
  const r = `${T0}O ${A}, ${Array.from({ length: N }, (_, i) => { const u = (i + 1) / N; return `${Math.round(T0 + (T1 - T0) * u)}L ${(A + (B - A) * toc(u)).toFixed(1)}`; }).join(", ")}, ${ve}G 360`;
  const bo = (h, y) => ({ ["rang" + h]: { o: `18.3333 ${y}`, r, s, ...di }, ["nen" + h]: { o: `18.3333 ${y}`, ...di } }), M = theo(dur, { o: "18.3333 18.3333", ...di }), R = theo(dur, { o: "0 0", s });
  return { ...bo("", 18.3333), ...bo("D", 17.6667), ...lienNet(dur, { than, hinh: (t) => [{ d: [M(t)([18.3333, 18.3333])], r: BK * R(t).s }], phai: [18.9867, 10.07], chan: [11.3017, 21.5488], chan2: [11.3688, 21.5224] }) };
};
const DUR = 940, T1 = 600, CAM = 675;
// Răng bên trái bánh đi lên nên ăn vào sườn ghim như bánh cóc: vặn ngược thì ghim lún, quay tới thì ghim leo từng nấc.
const than = {
  o: "11 22.6667", ty: `110O .5, 150L .5, 215O -.4, 260G -.2, 325O -.75, 370G -.55, 435O -1.05, 480G -.88, 545O -1.25, ${T1}L -1.25, ${CAM}F 0`,
  r: `110O .8, 150L .8, 215O -1.6, 260G -1, 325O -2.8, 370G -2.1, 435O -3.9, 480G -3.2, 545O -4.6, ${T1}L -4.6, ${CAM}F -1, ${CAM + 90}O 1.6, ${CAM + 190}G 0`,
  sy: `${CAM}L 1, ${CAM + 60}O .945, ${CAM + 170}G 1.012, ${CAM + 250}G 1`, sx: `${CAM}L 1, ${CAM + 60}O 1.02, ${CAM + 170}G 1`,
};
export default {
  y: "Bánh răng vặn ngược lấy đà làm cây ghim lún xuống, rồi quay trọn một vòng, răng ăn vào sườn ghim kích nó leo lên từng nấc như bánh cóc, bánh khớp lại thì ghim rơi cắm phập xuống mũi nhọn, lún nhẹ rồi đứng yên",
  spec: spec(DUR, {
    // Lỗ tròn trễ lại sau mỗi nấc; lúc ghim lún thì lỗ rướn lên để ở Fill không thông với góc khuyết.
    than, vong: { o: "11 10.3333", up: "than", ty: `110O -.5, 150L -.5, 200O .5, 270G -.1, 310O .5, 380G -.1, 420O .5, 490G -.1, 530O .45, ${T1}G 0, ${CAM}G -.5, ${CAM + 70}O -.45, ${CAM + 240}G 0`, tx: `${CAM - 40}L 0, ${CAM + 40}O -.35, ${CAM + 120}G -.3, ${CAM + 240}G 0` },
    ...banhGhim(DUR, than, { T0: 110, T1, ve: 740, s: `110O .9, 150L .9, 360G 1.07, 540G 1.07, 680G .97, 820G 1`, tx: "160L 0, 360G -.2, 540G -.2, 700G 0", ty: "160L 0, 360G -.2, 540G -.2, 700G 0" }),
  }, { tron: true }),
  ve: veGhim({
    vien: Array(2).fill("M11 2.3333" + TRAI), cao: 1.3333, ho: den("nen", MUI) + den("rang", DIA(18.3333)), hoT: den("nen", MUIT) + den("rang", DIA(18.3333)), hoD: den("nenD", MUID) + den("rangD", DIA(17.6667)),
  }, (c, s) => (s === "outline" ? haiNet("M11 2.3333C15.3293 2.3333 18.8464 5.7767 18.9867 10.07", "M3 10.3333C3 16.3333 8.8889 21 11 21.6667C11.0909 21.638 11.1975 21.5921 11.3017 21.5488")
    : s === "outline-duo" ? haiNet("M11 2.3333C15.1013 2.3333 18.8324 5.5449 18.9929 10.0511", "M3 10.3333C3 16.3333 8.8889 21 11 21.6667C11.1112 21.6315 11.2381 21.5795 11.3688 21.5224", "chan2") : "")
    + (s === "fill-duo" ? net("rangD", RANG(17.6667), c) + net("rangD", VANH(17.6667), c) : net("rang", RANG(18.3333), c) + net("rang", VANH(18.3333), c))),
};
