import { spec, net, mang, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
const tron = (x, y, r) => `M${x} ${+(y - r).toFixed(4)}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const DAU = tron(10, 6.6667, 3), DAUT = tron(10, 6.334, 3.6667);
const VAI = "M15.3867 19.756C16.5027 19.368 17.0747 18.08 16.5413 17.0253C15.3333 14.6373 12.86 12.9987 10 12.9987C7.14 12.9987 4.6667 14.636 3.4587 17.0253C2.9253 18.08 3.496 19.368 4.6133 19.756C5.988 20.2333 7.824 20.6667 10 20.6667C12.176 20.6667 14.012 20.2333 15.3867 19.756Z";
const VAIT = "M2.5663 16.6053C3.9376 13.8929 6.7479 12.0299 10 12.0299C13.2524 12.0299 16.0624 13.8945 17.4336 16.6052C18.2599 18.2389 17.3605 20.1597 15.7151 20.7319C14.2575 21.2379 12.3093 21.698 10 21.698C7.6907 21.698 5.7428 21.238 4.2853 20.732C2.6373 20.1597 1.7405 18.2384 2.5663 16.6053Z";
// Hai cung gốc là hai vòng đồng tâm quanh miệng, bán kính 3 và 7,3333, góc quạt 90 độ. Bản tô y hệt nhưng cao hơn 0,3327.
const X = 14.3333, G = Math.SQRT1_2, BUOC = 4.3333, VONG = [2, 1, 0, -1];
const S1T = "M15.7476 3.5058C16.1381 3.1153 16.7712 3.1153 17.1617 3.5058C17.8844 4.2283 18.3333 5.2304 18.3333 6.3342C18.3333 7.4381 17.8844 8.4401 17.1617 9.1627C16.7712 9.5532 16.1381 9.5532 15.7476 9.1627C15.3571 8.7721 15.3571 8.139 15.7476 7.7485C16.1104 7.3857 16.3333 6.8864 16.3333 6.3342C16.3333 5.7821 16.1104 5.2828 15.7476 4.92C15.3571 4.5295 15.3571 3.8963 15.7476 3.5058Z", S2T = "M18.8115 .4413C19.202 .0508 19.8352 .0508 20.2257 .4413C21.7321 1.9478 22.6667 4.0325 22.6667 6.3338C22.6667 8.6351 21.7321 10.7198 20.2257 12.2262C19.8352 12.6167 19.202 12.6167 18.8115 12.2262C18.4211 11.8357 18.4211 11.2025 18.8115 10.812C19.9584 9.6651 20.6667 8.0831 20.6667 6.3338C20.6667 4.5844 19.9584 3.0024 18.8115 1.8555C18.4211 1.465 18.4211 .8319 18.8115 .4413Z";
const cung = (y, r) => { const d = +(G * r).toFixed(4); return `M${+(X + d).toFixed(4)} ${+(y + d).toFixed(4)}A${r} ${r} 0 0 0 ${+(X + d).toFixed(4)} ${+(y - d).toFixed(4)}`; };
const trang = (part, d) => `<path data-part="${part}" fill="#fff" d="${d}"/>`, den = (part, d, them = "") => `<path data-part="${part}" fill="#000" ${them} d="${d}"/>`;
/** Lời nói: pha là số nấc sóng đã đi (mỗi tiếng một nấc, 0 tới 2), mieng: miệng chúi tới thì tâm sóng dời theo, ngoai: sóng tan ở bán kính này; nguoi, vai, dau: thân người. Vẽ như side-profile-connection: đĩa trắng rồi đĩa đen, nên sóng to nhỏ đều dày 2. */
export const noi = (dur, { pha, mieng, ngoai, nguoi, vai, dau }) => {
  const P = track("tx", pha, dur), M = track("tx", mieng, dur), R = (j, t) => { const r = BUOC * (j + tai(P, t)) - 4 / 3; return r > 7.3333 ? 7.3333 + (r - 7.3333) * 1.5 : r; }, bp = {};
  // [mép trong, mép ngoài] của một làn: dày dần lên lúc mới mọc, mỏng dần lúc tới xa nhất; mỏng dưới 0,3 thì tắt hẳn.
  const mep = (j, t) => { const r = R(j, t), xa = ngoai - Math.max(0, tai(M, t)), a = Math.min(Math.max(r - 1, 1.5), xa + 0.3), b = Math.min(Math.max(r + 1, 1.2), xa); return b - a > 0.3 ? [a, b] : r < 3 ? [a, Math.min(b, 1.45)] : [xa + 0.3, xa - 1.2]; };
  for (const [k, y] of [["", 6.6667], ["t", 6.334]]) {
    const o = `${X} ${y}`, f = (g) => khung(dur, o, undefined, g);
    for (const j of VONG) {
      const n = `${k}${j + 1}`;
      bp[`vo${n}`] = f((t) => ({ s: mep(j, t)[1] / 4, tx: tai(M, t) }));
      bp[`lo${n}`] = f((t) => ({ s: mep(j, t)[0] / 4, tx: tai(M, t) }));
      for (const [c, h] of [["a", -1], ["b", 1]]) bp[c + n] = f((t) => { const [a, b] = mep(j, t), r = (a + b) / 2; return { tx: G * r + tai(M, t), ty: h * G * r, s: Math.max(0.001, (b - a) / 2) }; });
    }
    bp[`quat${k}`] = f((t) => ({ tx: tai(M, t) }));
  }
  bp.song = { o: "12 12", op: `0L 0, 1L 1, ${dur - 2}L 1, ${dur - 1}L 0` };
  bp.yen = { o: "12 12", op: `0L 1, 1L 0, ${dur - 2}L 0, ${dur - 1}L 1` };
  return spec(dur, { ...bp, nguoi: { o: "10 21", ...nguoi }, vai: { o: "10 21.6667", up: "nguoi", ...vai }, dau: { o: "10 10.3333", up: "nguoi", ...dau } }, { tron: true });
};
const song = (c, k = "") => {
  const y = k ? 6.334 : 6.6667, D = tron(X, y, 4), C = tron(X, y, 1), n = (j) => `${k}${j + 1}`;
  return (k ? mang("yen", S1T, c) + mang("yen", S2T, c) : net("yen", cung(y, 3), c) + net("yen", cung(y, 7.3333), c)) + `<mask id="IDs" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path fill="#000" d="M-60-60H84V84H-60Z"/>${VONG.map((j) => trang(`vo${n(j)}`, D) + den(`lo${n(j)}`, D)).join("")}${den(`quat${k}`, `M-60-60H84V84H-60ZM${X} ${y}L${X + 50} ${y - 50}V${y + 50}Z`, 'fill-rule="evenodd"')}${VONG.map((j) => trang(`a${n(j)}`, C) + trang(`b${n(j)}`, C)).join("")}</mask><g data-lop="" mask="url(#IDs)">${mang("song", "M12-12H36V30H12Z", c, AN)}</g>`;
};
export default {
  y: "Người ngả ra lấy hơi rồi chúi tới nói hai tiếng, tiếng sau to hơn, mỗi tiếng một làn sóng mọc ra từ miệng đẩy các làn trước đi xa dần rồi tan",
  spec: noi(960, {
    pha: "150G -.12, 200L -.12, 390S 1, 450L 1.02, 670S 2.02, 800G 2",
    mieng: "150G -.4, 190L -.4, 290O 1, 330L 1, 425G -.4, 440L -.4, 540O 1.95, 565L 1.95, 680G .1, 800G 0",
    ngoai: 9.1,
    nguoi: { r: "150G -6.5, 190L -6.5, 290O 4, 330L 4, 425G -4, 440L -4, 540O 7.5, 560L 7.5, 680G 0, 800G -.6, 890G 0" },
    vai: { sy: "150G 1.06, 190L 1.06, 290O .96, 340L .96, 430G 1.05, 540O .92, 610L .92, 780G 1.01, 880G 1" },
    dau: { tx: "150G -.3, 190L -.3, 290O .3, 330L .3, 430G -.2, 540O .5, 560L .5, 670G 0", ty: "150G -.4, 190L -.4, 290O .3, 330L .3, 430G -.3, 540O .7, 560L .7, 670G .1, 880G 0" },
  }),
  ve: {
    outline: net("dau", DAU) + song(2) + net("vai", VAI),
    "outline-duo": mang("dau", DAU, 2, 'opacity=".3"') + net("dau", DAU) + song(1) + net("vai", VAI),
    fill: song(2, "t") + mang("vai", VAIT) + mang("dau", DAUT),
    "fill-duo": song(1, "t") + mang("vai", VAIT, 2, 'opacity=".4"') + mang("dau", DAUT, 2, 'opacity=".4"'),
  },
};
