import { spec, track, net, mang, mo, khoet, AN } from "./_dung.mjs";
// Trăng là đĩa tròn bị bóng tối (một đĩa khác) che. Bóng trượt dọc trục trăng thì trăng đầy lên hay khuyết lại. Hai cung viền dài ngắn theo chỗ
// hai vòng cắt nhau, vẽ bằng d từ giữa cung ra hai đầu, nên nét luôn giữ độ dày. Mọi thứ tính từ một số: bóng lùi ra bao xa.
const DUR = 920, so = (n) => +n.toFixed(4), C = [12.3333, 12], B = [17.3333, 7.3333], R = 9.6667, r = 8.3333, L0 = Math.hypot(B[0] - C[0], B[1] - C[1]), U = [(B[0] - C[0]) / L0, (B[1] - C[1]) / L0], G = Math.atan2(U[1], U[0]);
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const LUI = track("lui", "170S -.9333, 182G -.9333, 440G 4, 490G 4, 690G -.3333, 830G 0", DUR);
const lui = (t) => { if (t <= 0) return 0; const i = LUI.findIndex((m) => t <= m[0]), [a, u, e] = LUI[i - 1], [b, v] = LUI[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); };
// Góc nửa cung: ngoài đo từ phía lưng trăng, trong đo từ đáy bóng.
const goc = (l) => { const D = L0 + l; return [Math.PI - Math.acos((D * D + R * R - r * r) / (2 * D * R)), Math.acos((D * D + r * r - R * R) / (2 * D * r))]; };
const [NG, TR] = [Math.PI * 0.95, Math.PI * 0.6];
// Mỗi cung chia 14 đoạn: cung dài thì trình duyệt đo hụt, đầu nét không tới đúng mũi trăng.
const cung = ([x, y], k, max, chieu) => { const p = (a) => `${so(x + k * Math.cos(G + Math.PI + chieu * a))} ${so(y + k * Math.sin(G + Math.PI + chieu * a))}`, f = chieu > 0 ? 1 : 0; return `M${p(0)}` + Array.from({ length: 14 }, (_, i) => `A${k} ${k} 0 0 ${f} ${p((max * (i + 1)) / 14)}`).join(""); };
const LUC = Array.from({ length: 70 }, (_, i) => (DUR * i) / 69), ghi = (f) => LUC.map((t) => `${so(t)}L ${so(f(lui(t)))}`).join(", ");
const HIEN = `0L 1, ${DUR - 1.2}L 1, ${DUR - 0.6}L 0`, TAM = C.join(" ");
const dia = ([x, y], k) => `M${x} ${y - k}a${k} ${k} 0 1 0 0 ${2 * k}a${k} ${k} 0 1 0 0 ${-2 * k}`;
const YEN = "M17.3333 15.6667C12.7307 15.6667 9 11.936 9 7.3333C9 5.5307 9.5773 3.868 10.5493 2.504C6.064 3.3413 2.6667 7.2707 2.6667 12C2.6667 17.3387 6.9947 21.6667 12.3333 21.6667C16.8293 21.6667 20.5973 18.592 21.6787 14.4347C20.412 15.212 18.928 15.6667 17.3333 15.6667Z";
const KHOI = "M22.2733,13.6307c-.328-.244-.772-.2627-1.1173-.0493-1.1573,.7093-2.4787,1.084-3.8227,1.084-4.044,0-7.3333-3.2893-7.3333-7.3333,0-1.528,.472-2.996,1.364-4.248,.236-.332,.248-.7747,.028-1.1187-.2187-.344-.6227-.5147-1.0267-.4453C5.3253,2.4627,1.6667,6.8693,1.6667,12c0,5.8813,4.7853,10.6667,10.6667,10.6667,4.8507,0,9.092-3.2813,10.3133-7.9813,.1027-.3947-.0453-.812-.3733-1.0547Z";
const KHOI2 = "M11.3923 1.9659C11.6117 2.3097 11.6004 2.7522 11.3637 3.0843C10.5067 4.287 10 5.7484 10 7.3333C10 11.3837 13.283 14.6667 17.3333 14.6667C18.7345 14.6667 20.0387 14.2679 21.1556 13.5824C21.5033 13.3689 21.9459 13.3883 22.2737 13.6311C22.6017 13.8739 22.7492 14.2915 22.6464 14.6864C21.4539 19.2713 17.298 22.6667 12.3333 22.6667C6.4424 22.6667 1.6667 17.8909 1.6667 12C1.6667 6.7794 5.4168 2.4449 10.3658 1.521C10.7667 1.4461 11.1728 1.6222 11.3923 1.9659Z";
const vien = (c = 1) => net("ngA", cung(C, R, NG, 1), c, AN) + net("ngB", cung(C, R, NG, -1), c, AN) + net("trA", cung(B, r, TR, 1), c, AN) + net("trB", cung(B, r, TR, -1), c, AN);
const long = (c, them = 0) => khoet(`<path data-part="bong" fill="#000" d="${dia(B, r - them)}"/>`, mang("dia", dia(C, R + them), c, AN), "b");
const ngoai = { o: TAM, op: HIEN, d: ghi((l) => 1 - goc(l)[0] / NG) }, trong = { o: TAM, op: HIEN, tx: ghi((l) => l * U[0]), ty: ghi((l) => l * U[1]), d: ghi((l) => 1 - goc(l)[1] / TR) };
export default {
  y: "Trăng ngả mình cho khuyết mảnh lại, rồi đu sang bên kia trong lúc bóng tối lùi ra làm trăng đầy lên, sau đó bóng phủ về và trăng nằm yên",
  spec: spec(DUR, {
    root: { o: TAM, r: "170S -8, 182G -8, 440G 26, 490G 26, 690G -3, 830G 0" },
    yen: { o: TAM, op: `0L 0, ${DUR - 1.2}L 0, ${DUR - 0.6}L 1` },
    dia: { o: TAM, op: HIEN }, ngA: ngoai, ngB: ngoai, trA: trong, trB: trong,
    bong: { o: TAM, tx: trong.tx, ty: trong.ty },
  }, { tron: true }),
  ve: {
    outline: net("yen", YEN) + vien(),
    "outline-duo": mo(0.3, mang("yen", YEN, 2), long(2)) + net("yen", YEN) + vien(),
    fill: mang("yen", KHOI) + long(1, 0.16) + vien(),
    "fill-duo": mo(0.4, mang("yen", KHOI2, 2), long(2, 0.16), vien(2)),
  },
};
