import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { ghiGon, hamMoc } from "./caret-down.mjs";
// Nhánh là con rắn trườn trên một đường ray có sẵn: từ ngoài mép trái, qua khúc cong, xuống dốc rồi lượn nhập hẳn vào dòng chính. Ray chẻ ở điểm M giữa dốc:
// nửa đuôi `nt` bớt đầu ngoài, nửa đầu `nd` bớt đầu trong (kênh `d`), nên nhánh luôn liền và nét luôn dày 2.
const DO = Math.PI / 180, so = (n) => +n.toFixed(4), NGOAI = 6, CHINH = 7;
const M = [10.3, 8.6336], R = 4, H = 13.6667;
// Cung nhập dòng: từ dốc 45 độ lượn về nằm ngang, tiếp xúc đường giữa dòng chính.
const X1 = M[0] + (H - R * (1 - Math.cos(45 * DO)) - M[1]), Y1 = H - R * (1 - Math.cos(45 * DO)), X2 = X1 + R * Math.sin(45 * DO), RAY = 3;
const DUOI = `M${so(3.6667 - NGOAI)} 6.3333H6.896c.7067 0 1.3853.2813 1.8853.7813L${M.join(" ")}`, DAU = `M${M.join(" ")}L${so(X1)} ${so(Y1)}A${R} ${R} 0 0 0 ${so(X2)} ${H}H${so(X2 + RAY)}`;
const L1 = NGOAI + 3.2293 + 2.0407 + (M[0] - 8.7813) * Math.SQRT2, L2 = (X1 - M[0]) * Math.SQRT2 + R * 45 * DO + RAY, NGHI = (12 - M[0]) * Math.SQRT2, L3 = 20.6667 + CHINH;
/** truon: đầu nhánh trườn tới (dương) hay lùi; duoi: đuôi nhánh; mui: mũi dòng chính tới hay lùi; than: cả dòng chính. */
export const nhap = (D, { truon, duoi, mui, than = {} }) => {
  const g = (m, f, lech) => { const h = hamMoc(m, D); return ghiGon((t) => f(h(t)), 0, D, D, lech); }, o = "12 12";
  const hien = { op: `0L 0, 1L 1, ${D - 5}L 1, ${D - 4}L 0` }, nghi = { op: `0L 1, 1L 0, ${D - 5}L 0, ${D - 4}L 1` };
  return spec(D, {
    th: { o: "1 13.6667", ...than }, ny: { o, ...nghi }, vy: { o, up: "th", ...nghi },
    nt: { o, ...hien, d: g(duoi, (v) => -(NGOAI + v) / L1 / 1.01, 0.0008) }, nd: { o, ...hien, d: g(truon, (v) => (1 - (NGHI + v) / L2) / 1.01, 0.0008) },
    vt: { o, up: "th", ...hien, d: g(mui, (v) => (CHINH - v) / L3 / 1.01, 0.0005) }, vd: { o, up: "th", ...hien, tx: mui },
  }, { tron: true });
};
const nhanh = (c) => net("nt", DUOI, c, AN) + net("nd", DAU, c, AN);
const chinh = (nghi) => nghi + net("vt", `M1 ${H}H${so(21.6667 + CHINH)}`, 1, AN) + net("vd", "M18 10L21.6667 13.6667L18 17.3333", 1, AN);
const N0 = "M3.6667 6.3333h3.2293c.7067 0 1.3853.2813 1.8853.7813l3.2187 3.2187", V0 = net("vy", "M21.6667 13.6667H1") + net("vy", "M18 10L21.6667 13.6667L18 17.3333");
const N1 = "M3.6667 7.3333h3.228c.4453 0 .864.1733 1.1787.488l3.2187 3.2187c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-3.2187-3.2187c-.6933-.6933-1.6133-1.0747-2.5933-1.0747H3.6667c-.552 0-1 .448-1 1s.448 1 1 1Z";
const N2 = "M3.6667 7.3333H6.8947C7.34 7.3333 7.7587 7.5067 8.0733 7.8213L11.292 11.04C11.4867 11.2347 11.7427 11.3333 11.9987 11.3333 12.2547 11.3333 12.5107 11.236 12.7053 11.04 13.096 10.6494 13.096 10.016 12.7053 9.6253L9.4867 6.4067C8.7933 5.7133 7.8733 5.332 6.8933 5.332H3.6667C3.1147 5.332 2.6667 5.78 2.6667 6.332 2.6667 6.884 3.1147 7.332 3.6667 7.332V7.3333Z";
const V1 = mang("vy", "m22.3733 12.96-3.6667-3.6667c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.96 1.96H1c-.552 0-1 .448-1 1s.448 1 1 1H19.252l-1.96 1.96c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.6667-3.6667c.3907-.3907.3907-1.024 0-1.4147Z");
export default {
  y: "Hai dòng xe nhập làn: nhánh con lùi lấy đà, mũi tên chính khựng lùi nhường đường, nhánh trườn xuống dốc lượn nhập hẳn vào dòng chính rồi dòng chính được tiếp sức vọt mũi tới trước, nhánh rút về chỗ",
  spec: nhap(920, {
    truon: "190S -2.3, 225L -2.3, 440S 6.6, 490L 6.6, 740S -.5, 880G 0", duoi: "190S -2.4, 235L -2.4, 455S 2.3, 490L 2.3, 740S -.4, 880G 0",
    mui: "190S -1.6, 335L -1.6, 525S 1.2, 590L 1.2, 755S -.3, 880G 0",
  }),
  ve: {
    outline: net("ny", N0, 2) + nhanh(2) + chinh(V0),
    "outline-duo": net("ny", N0) + nhanh(1) + chinh(V0),
    fill: mang("ny", N1, 2) + nhanh(2) + chinh(V1),
    "fill-duo": mo(0.4, mang("ny", N2, 2) + nhanh(2)) + chinh(V1),
  },
};
