import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { gon, lopGon } from "./rect-layout-grid-3.mjs";
// Ô chọn có đáy thả xuống được. a: đáy rơi xuống bao nhiêu; b: đáy trĩu thêm ở ngay dưới mũi V (x 16).
const o = ([a, b], no = 0) => {
  const g = gon, l = 2.3333 - no, r = 21.6667 + no, t = 6.3333 - no, d = 17.6667 + a + no, R = 2.6667 + no, k = R * 0.4477, e = b / 0.56, mt = e / 4, mp = e / 3.2, K = (m) => R * (0.5523 + 0.12 * m), vai = (m) => d - R * (1 + m);
  // Đáy là một đường trĩu lồi đều, hai góc bo nối êm vào nó; mt, mp: độ dốc ở đầu trái, đầu phải, càng dốc thì vai (vai) càng thoải.
  const day = b ? `C${g(l)} ${g(vai(mt) + K(mt))} ${g(5 - K(mt))} ${g(d - mt * K(mt))} 5 ${g(d)}C9 ${g(d + e)} 15.8 ${g(d + e)} 19 ${g(d)}C${g(19 + K(mp))} ${g(d - mp * K(mp))} ${g(r)} ${g(vai(mp) + K(mp))} ${g(r)} ${g(vai(mp))}` : `C${g(l)} ${g(d - k)} ${g(l + k)} ${g(d)} 5 ${g(d)}H19C${g(r - k)} ${g(d)} ${g(r)} ${g(d - k)} ${g(r)} ${g(d - R)}`;
  return `M19 ${g(t)}H5C${g(l + k)} ${g(t)} ${g(l)} ${g(t + k)} ${g(l)} ${g(t + R)}V${g(b ? vai(mt) : d - R)}${day}V${g(t + R)}C${g(r)} ${g(t + k)} ${g(r - k)} ${g(t)} 19 ${g(t)}Z`;
};
const V = "M13.6667 11.3333L16 13.6667L18.3333 11.3333", CHU = "M6 12H9.6667";
/** day: mốc đáy tự rơi, tự sập; mui: mốc mũi V đi xuống, mũi chạm đáy là đẩy đáy đi theo (khe 0,6); triu: đáy trĩu nhiều nhất dưới mũi; chu: mốc vạch chữ { ty, r }; hop: cả ô giật. */
export const thaDay = (dur, { day, mui, triu, chu, hop, nac = [0.4, 0.35] }) => {
  const [a, m, z] = [day, mui, triu].map((x) => doc("tx", x, dur)), sau = (t) => { const d = Math.max(m(t), m(t + 18)) - 1.4, b = Math.max(0, Math.min(z(t), d)); const x = Math.max(a(t), d - b), n = Math.abs(x) < 0.9 ? nac[0] / 2 : nac[0]; return [Math.round(x / n) * n, b]; }, P = dangNe(dur, "o", sau, [nac[0] / 2, nac[1]], { up: "hop", tranh: [hop] });
  const to = (c, no) => lopGon(P, (v) => o(v, no), "mang", c), ky = (c) => net("v", V, c) + net("chu", CHU, c), den = (p, d) => net(p, d).replace('stroke="currentColor"', 'stroke="#000"');
  return { spec: spec(dur, { ...P.bp, hop: { o: "12 12", ty: hop }, v: { o: "16 12.5", up: "hop", ty: mui }, chu: { o: "7.8333 12", up: "hop", ...chu } }, { tron: true }), ve: {
    outline: lopGon(P, (v) => o(v), "net") + ky(2), "outline-duo": mo(0.3, to(2, 0)) + lopGon(P, (v) => o(v), "net") + ky(1),
    fill: khoet(den("v", V) + den("chu", CHU), to(1, 1)), "fill-duo": mo(0.4, to(2, 1)) + ky(1),
  } };
};
export default {
  y: "Đạp đáy hộc: mũi V nhún lên rồi bổ mạnh xuống đáy ô, đáy trĩu dưới mũi rồi tuột chốt bị đẩy xuống thành ô mở cao thêm một phần ba, vạch chữ rơi theo xuống hàng dưới, giữ một nhịp, rồi mũi V bật lên, đáy đóng sập theo, cả ô nẩy, vạch chữ giật lên rồi nằm yên",
  ...thaDay(920, {
    mui: "130S -1.5, 155L -1.5, 240F 1.5, 375S 5.4, 495L 5.4, 640S -1.1, 780S 0", triu: "240L .7, 375S 0", day: "370L 0, 375L 4, 400S 4.5, 515L 4.5, 660F -.4, 800S 0",
    chu: { ty: "270L 0, 420F 3, 455S 2.5, 490S 3, 540L 3, 690S -1.3, 830S 0" }, hop: "130S -.4, 240L -.4, 370S 0, 645L 0, 715O -1.2, 850S 0",
  }),
};
