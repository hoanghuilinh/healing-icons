import { spec, track, net, mang, mo, khoet, AN } from "./_dung.mjs";
// Trăng là đĩa tròn bị bóng tối (một đĩa khác) che. Bóng trượt dọc trục trăng thì trăng đầy lên hay khuyết lại. Hai cung viền dài ngắn theo chỗ
// hai vòng cắt nhau, vẽ bằng d từ giữa cung ra hai đầu, nên nét luôn giữ độ dày. Mọi thứ tính từ một số: bóng lùi ra bao xa.
const DUR = 920, so = (n) => +n.toFixed(4), C = [9.25, 9], B = [13, 5.5], R = 7.25, r = 6.25, L0 = Math.hypot(B[0] - C[0], B[1] - C[1]), U = [(B[0] - C[0]) / L0, (B[1] - C[1]) / L0], G = Math.atan2(U[1], U[0]);
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const LUI = track("lui", "160O -.7, 190G -.7, 440G 3, 490G 3, 690G -.25, 830G 0", DUR);
const lui = (t) => { if (t <= 0) return 0; const i = LUI.findIndex((m) => t <= m[0]), [a, u, e] = LUI[i - 1], [b, v] = LUI[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); };
// Góc nửa cung: ngoài đo từ phía lưng trăng, trong đo từ đáy bóng.
const goc = (l) => { const D = L0 + l; return [Math.PI - Math.acos((D * D + R * R - r * r) / (2 * D * R)), Math.acos((D * D + r * r - R * R) / (2 * D * r))]; };
const [NG, TR] = [Math.PI * 0.95, Math.PI * 0.6];
// Mỗi cung chia 14 đoạn: cung dài thì trình duyệt đo hụt, đầu nét không tới đúng mũi trăng.
const cung = ([x, y], k, max, chieu) => { const p = (a) => `${so(x + k * Math.cos(G + Math.PI + chieu * a))} ${so(y + k * Math.sin(G + Math.PI + chieu * a))}`, f = chieu > 0 ? 1 : 0; return `M${p(0)}` + Array.from({ length: 14 }, (_, i) => `A${k} ${k} 0 0 ${f} ${p((max * (i + 1)) / 14)}`).join(""); };
const LUC = Array.from({ length: 70 }, (_, i) => (DUR * i) / 69), ghi = (f) => LUC.map((t) => `${so(t)}L ${so(f(lui(t)))}`).join(", ");
const HIEN = `0L 1, ${DUR - 1.2}L 1, ${DUR - 0.6}L 0`, TAM = C.join(" ");
const dia = ([x, y], k) => `M${x} ${y - k}a${k} ${k} 0 1 0 0 ${2 * k}a${k} ${k} 0 1 0 0 ${-2 * k}`;
const YEN = "M13 11.75C9.548 11.75 6.75 8.952 6.75 5.5C6.75 4.148 7.183 2.901 7.912 1.878C4.548 2.506 2 5.453 2 9C2 13.004 5.246 16.25 9.25 16.25C12.622 16.25 15.448 13.944 16.259 10.826C15.309 11.409 14.196 11.75 13 11.75Z";
const KHOI = "M16.705,10.223c-.246-.183-.579-.197-.838-.037-.868,.532-1.859,.813-2.867,.813-3.033,0-5.5-2.467-5.5-5.5,0-1.146,.354-2.247,1.023-3.186,.177-.249,.186-.581,.021-.839-.164-.258-.467-.386-.77-.334C3.994,1.847,1.25,5.152,1.25,9c0,4.411,3.589,8,8,8,3.638,0,6.819-2.461,7.735-5.986,.077-.296-.034-.609-.28-.791Z";
const KHOI2 = "M8.54419 1.47446C8.70875 1.73227 8.70028 2.06417 8.52278 2.31324C7.88003 3.21522 7.5 4.31129 7.5 5.49999C7.5 8.53778 9.96222 11 13 11C14.0509 11 15.029 10.7009 15.8667 10.1868C16.1275 10.0267 16.4594 10.0412 16.7053 10.2233C16.9513 10.4054 17.0619 10.7186 16.9848 11.0148C16.0904 14.4535 12.9735 17 9.25 17C4.83179 17 1.25 13.4182 1.25 8.99999C1.25 5.08453 4.06262 1.83365 7.77437 1.14073C8.07502 1.0846 8.37963 1.21666 8.54419 1.47446Z";
const vien = (c = 1) => net("ngA", cung(C, R, NG, 1), c, AN) + net("ngB", cung(C, R, NG, -1), c, AN) + net("trA", cung(B, r, TR, 1), c, AN) + net("trB", cung(B, r, TR, -1), c, AN);
const long = (c, them = 0) => khoet(`<path data-part="bong" fill="#000" d="${dia(B, r - them)}"/>`, mang("dia", dia(C, R + them), c, AN), "b");
const ngoai = { o: TAM, op: HIEN, d: ghi((l) => 1 - goc(l)[0] / NG) }, trong = { o: TAM, op: HIEN, tx: ghi((l) => l * U[0]), ty: ghi((l) => l * U[1]), d: ghi((l) => 1 - goc(l)[1] / TR) };
export default {
  y: "Trăng ngả mình cho khuyết mảnh lại, rồi đu sang bên kia trong lúc bóng tối lùi ra làm trăng đầy lên, sau đó bóng phủ về và trăng nằm yên",
  spec: spec(DUR, {
    root: { o: TAM, r: "160O -8, 190G -8, 440G 26, 490G 26, 690G -3, 830G 0" },
    yen: { o: TAM, op: `0L 0, ${DUR - 1.2}L 0, ${DUR - 0.6}L 1` },
    dia: { o: TAM, op: HIEN }, ngA: ngoai, ngB: ngoai, trA: trong, trB: trong,
    bong: { o: TAM, tx: trong.tx, ty: trong.ty },
  }, { tron: true }),
  ve: {
    outline: net("yen", YEN) + vien(),
    "outline-duo": mo(0.3, mang("yen", YEN, 2), long(2)) + net("yen", YEN) + vien(),
    fill: mang("yen", KHOI) + long(1, 0.12) + vien(),
    "fill-duo": mo(0.4, mang("yen", KHOI2, 2), long(2, 0.12), vien(2)),
  },
};
