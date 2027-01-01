import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { mocDoi } from "./arrow-bold-right-from-line.mjs";
import { quay } from "./play-rotate-clockwise.mjs";
const so = (n) => +n.toFixed(3), RAD = Math.PI / 180;
// ===== Dùng chung (reduce-2 cũng dùng): nét cong vẽ sẵn theo nấc, mỗi khung hình hiện đúng một nấc nên nét luôn dày 2 và không có khớp =====
/** chon(t): khoá (chuỗi) của nấc ở thời điểm t; "" là hình nghỉ. dau: chữ đứng trước tên bộ phận; up: bộ phận mang các nấc. Trả { parts, nac: [khoá...] }; vẽ mỗi nấc bằng bộ phận `dau + số thứ tự`, hình nghỉ bằng `dau + "y"`. */
export const nacTheo = (dur, chon, dau, up) => {
  const n = Math.round(dur * 0.06), D = [];
  for (let i = 0; i <= n; i++) { const m = i < 1 || i > n - 2 ? "" : chon((dur * i) / n); if (D.at(-1)?.m !== m) D.push({ m, t: i && mocDoi(i + 0.155, dur) }); }
  const nac = [...new Set(D.map((d) => d.m))].filter(Boolean);
  // Nấc mới hiện đủ trong 0,6 ms rồi nấc cũ mới tắt (track() tự lùi mốc tắt 1 ms nên viết sớm 1 ms), để nét không có khoảnh khắc nào bị mờ.
  const op = (m) => (D[0].m === m ? "" : "0L 0, ") + D.map((d, i) => (d.m !== m ? "" : `${i ? `${d.t}L 0, ${so(d.t + 0.6)}L 1` : "0L 1"}${D[i + 1] ? `, ${so(D[i + 1].t - 0.4)}L 1, ${so(D[i + 1].t + 0.2)}L 0` : ""}`)).filter(Boolean).join(", ");
  return { nac, parts: Object.fromEntries(["", ...nac].map((m) => [dau + (m ? nac.indexOf(m) : "y"), gon({ o: "12 12", up, op: op(m) })])) };
};
/** Mọi nấc nét chung một nhóm: thuộc tính nét viết một lần ở nhóm cho nhẹ. ve(khoá): đường vẽ của nấc. */
export const netNac = (nac, dau, ve, c = 1) => net("x", "", c).replace(/^<path /, '<g data-lop="" ').replace(/ ?data-part="x"/, "").replace(/ d="".*$/, ">") + nac.map((k, i) => `<path data-part="${dau}${i}" d="${ve(k)}" ${AN}/>`).join("") + "</g>";
// ===== Búa xích: cung là dây, đầu tam giác là quả búa. duoi: phần dây gần búa duỗi thẳng (0 đến 1,2), âm là cuộn vào trong =====
export const DUOI = 27.28, VONG = 287.72, DAI = 120, R = 9;
/** Các điểm của dây: [cuối phần tròn, hai điểm giữa, đầu búa], kèm hướng (rad). Độ cong giảm dần đều trong DAI độ cuối. */
export const day = (duoi) => {
  const a0 = (DUOI + VONG - DAI) * RAD, ds = (DAI * RAD * R) / 120, ra = [];
  let x = 12 + R * Math.cos(a0), y = 12 + R * Math.sin(a0), h = a0 + Math.PI / 2;
  for (let i = 0; i <= 120; i++) { if (i % 40 === 0) ra.push([x, y, h]); const k = ((1 - (duoi * (i + 0.5)) / 120) / R) * ds; x += Math.cos(h + k / 2) * ds; y += Math.sin(h + k / 2) * ds; h += k; }
  return ra;
};
const P = (x, y) => `${+x.toFixed(2)} ${+y.toFixed(2)}`;
const duong = (k) => {
  const D = day(+k), a = DUOI * RAD, t = (DAI * RAD * R) / 9;
  return `M${P(12 + R * Math.cos(a), 12 + R * Math.sin(a))}A${R} ${R} 0 0 1 ${P(D[0][0], D[0][1])}` + D.slice(1).map(([x, y, h], i) => { const [u, v, g] = D[i]; return `C${P(u + Math.cos(g) * t, v + Math.sin(g) * t)} ${P(x - Math.cos(h) * t, y - Math.sin(h) * t)} ${P(x, y)}`; }).join("");
};
const E0 = day(0).at(-1);
/** r: dãy mốc quay của cả vòng; s: cỡ vòng; duoi: như trên; lac: búa gật thêm (độ); root: kênh của cả hình (người ném ngả ngược phía búa). */
export const bua = (dur, { r, s, duoi, lac = "1L 0", root }) => {
  const U = doc("tx", duoi, dur), K = doc("tx", lac, dur), nut = nutCua(duoi, lac), cuoi = (t) => day(U(t)).at(-1);
  const N = nacTheo(dur, (t) => { const u = so(Math.round(U(t) * 12) / 12); return u ? `${u}` : ""; }, "n", "vong"), lech = (i) => gonMoc((t) => cuoi(t)[i] - E0[i], dur, 0.02, nut);
  return { nac: N.nac, spec: spec(dur, {
    ...(root ? { root } : {}), vong: { o: "12 12", r, s }, nen: { o: "12 12", s }, ...N.parts,
    dau: gon({ o: P(E0[0], E0[1]), up: "vong", tx: lech(0), ty: lech(1), r: gonMoc((t) => (cuoi(t)[2] - E0[2]) / RAD + K(t), dur, 0.3, nut, 0, 2) }),
  }, { tron: true }) };
};
const DAU = "M15.4853 7.5121 20.7648 8.3229 20.1012 3.2615Z", CUNG = "m20.0003 16.1265c-1.4961 2.8947-4.5171 4.8735-8.0003 4.8735-4.9707 0-9-4.0295-9-9s4.0293-9 9-9c2.4853 0 4.7353 1.0073 6.364 2.636";
const TO = "m12 22c-5.5143 0-10-4.4857-10-10S6.4857 2 12 2c2.6712 0 5.1823 1.0404 7.0709 2.9291.3907.3907.3907 1.0235 0 1.414s-1.0235.3907-1.414 0c-1.5111-1.5111-3.5201-2.3431-5.6569-2.3431-4.4115 0-8 3.5885-8 8s3.5885 8 8 8c3.0059 0 5.7305-1.6601 7.1113-4.3327.2545-.4903.86-.6804 1.3476-.4297.4909.2539.6829.8575.4297 1.3476-1.7259 3.3399-5.1321 5.4147-8.8887 5.4147Z";
const DT = "m21.0924 3.1315c-.0488-.3704-.2995-.6823-.6504-.8099-.3523-.1276-.7435-.0488-1.0189.2044l-4.6152 4.2507c-.2825.2604-.3907.6595-.2787 1.0273s.4245.6387.8047.6967l5.2793.8105c.0508.0079.1016.0117.1517.0117.2597 0 .5111-.1009.6992-.2852.2252-.22.3333-.5332.2923-.8451l-.664-5.0612Z";
export const veBua = (nac) => {
  const nacVe = (c) => netNac(nac, "n", duong, c), dauNet = net("dau", DAU).replace('fill="none"', 'fill="currentColor"');
  return {
    outline: net("ny", CUNG, 2) + nacVe(2) + dauNet, "outline-duo": mang("nen", "m12 21c4.9705 0 9-4.0295 9-9s-4.0295-9-9-9-9 4.0295-9 9 4.0295 9 9 9Z", 2, 'opacity=".3"') + net("ny", CUNG) + nacVe(1) + dauNet,
    fill: mang("ny", TO, 2) + nacVe(2) + mang("dau", DT), "fill-duo": mo(0.4, mang("ny", TO, 2), nacVe(2)) + mang("dau", DT),
  };
};
// ===== redo-2 =====
const DUR = 1000, B = bua(DUR, {
  r: quay(DUR, [[0, 133.333, 0, -34, 66, 66], [133.333, 533.333, -34, 363, 50, 50], [533.333, 616.667, 363, 365, 20, 20], [616.667, 716.667, 365, 377, 60, 20], [733.333, 883.333, 377, 360, 66, 66]]), s: "133.333S .9, 616.667L .9, 716.667F .92, 883.333S 1",
  duoi: "133.333S -.15, 250S 0, 450L 0, 566.667S .95, 600L .95, 716.667S -.25, 866.667S 0",
  root: { o: "12 12", tx: "416.667L 0, 533.333S -2.2, 616.667L -2.2, 716.667F .2, 866.667S 0", ty: "383.333L 0, 500S 2.3, 616.667L 2.3, 716.667F .2, 866.667S 0" },
});
export default {
  y: "Ném búa xích: quả búa tam giác lùi ghì xuống cuộn dây ngắn lại, kéo cả vòng quay vù trọn một vòng, tới đỉnh thì văng ra làm dây cung duỗi thẳng, rồi sức nặng rơi xuống lôi dây cuộn tròn trở lại",
  spec: B.spec, ve: veBua(B.nac),
};
