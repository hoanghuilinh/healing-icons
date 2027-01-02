import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { nacMin } from "./v-shaped-arrow-down.mjs";
// ===== Điểm chọn nhảy: nhân rơi khỏi vòng này sang vòng kia rồi được tung về; hai vòng há miệng về phía nhau =====
// Hai bản Outline: nhân nằm ở vòng trên lúc nghỉ. Hai bản Fill: vòng dưới là vòng đã đầy nhân, nên nhân đi ngược lại, cùng mốc thời gian.
const X = 5.6667, R = 3.3333, Y = [7, 17], s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), RAD = Math.PI / 180;
/** Vòng há miệng g độ mỗi bên; h: 1 miệng ở dưới, -1 ở trên. kin: khép bằng dây cung (nền nhạt). */
const vong = (i, kin) => ([g]) => {
  const h = i ? -1 : 1;
  if (!g) return `M${s(X - R)} ${Y[i]}a3.3333 3.3333 0 1 0 6.6667 0a3.3333 3.3333 0 1 0-6.6667 0Z`;
  const x = R * Math.sin(g * RAD), y = Y[i] + h * R * Math.cos(g * RAD);
  return `M${s(X + x)} ${s(y)}A3.33 3.33 0 1 ${h > 0 ? 0 : 1} ${s(X - x)} ${s(y)}${kin ? "Z" : ""}`;
};
/** Rơi nhanh dần đều từ [t0, v0] tới [t1, v1], chạm đích với tốc độ vừa (đường F chạm đích quá gắt khi rơi xa). */
export const roi = (t0, v0, t1, v1) => [0.2, 0.4, 0.6, 0.8, 1].map((u) => `${+(t0 + (t1 - t0) * u).toFixed(1)}L ${+(v0 + (v1 - v0) * (0.25 * u + 0.75 * u * u)).toFixed(3)}`).join(", ");
/** Mốc viết cho bản Outline (đi xuống là dương), bản Fill tự lật dấu. nhan: quãng nhân; di, den: vòng nhân rời, vòng nhân tới bị đẩy; mieng: [vòng rời, vòng tới] độ há; cỡ: nhân to nhỏ [Outline, Fill]; dong: [hàng rời, hàng tới]. */
export const nhayVong = (dur, { nhan, nhan2, di, den, mieng, co, dong, nac = 5 }) => {
  const bp = {}, D = {}, lat = (m) => m.replace(/([OGFPSL]) (-?)([\d.]+)/g, (_, c, d, v) => `${c} ${d || +v === 0 ? "" : "-"}${v}`);
  for (const [k, f, A] of [["o", (m) => m, 0], ["f", lat, 1]]) {
    const o = [`${X} ${Y[A]}`, `${X} ${Y[1 - A]}`];
    bp[`${k}n`] = { o: o[0], ty: k === "f" ? lat(nhan2) : nhan, s: co[A] };
    [di, den].forEach((m, j) => {
      bp[`${k}v${j}`] = { o: o[j], ty: f(m) };
      D[k + j] = dangNe(dur, `${k}${j}x`, nacMin(dur, [doc("r", mieng[j], dur)], [nac], [nac / 2]), [0.5], { o: o[j], up: `${k}v${j}`, tranh: [m] });
      Object.assign(bp, D[k + j].bp);
      bp[`${k}d${j}`] = { o: `17.6667 ${Y[j ? 1 - A : A]}`, ty: f(dong[j]) };
    });
  }
  const dg = (k, a, b) => net(`${k}d${k === "o" ? 0 : 1}`, "M13.6667 7H21.6667", a) + net(`${k}d${k === "o" ? 1 : 0}`, "M13.6667 17H21.6667", b);
  const vO = (c) => lopDang(D.o0, vong(0), "net", c) + lopDang(D.o1, vong(1), "net"), hat = (c) => mang("on", "M4.6667 7a1 1 0 1 0 2 0a1 1 0 1 0-2 0Z", c), dac = mang("fn", "M2.6667 17a3 3 0 1 0 6 0a3 3 0 1 0-6 0Z");
  return {
    spec: spec(dur, bp, { tron: true }),
    ve: {
      outline: dg("o", 2, 1) + vO(2) + hat(2), "outline-duo": mo(0.3, lopDang(D.o0, vong(0, true), "mang", 2)) + dg("o", 1, 1) + vO(1) + hat(1),
      fill: dg("f", 2, 1) + lopDang(D.f1, vong(0), "net", 2) + lopDang(D.f0, vong(1), "net") + dac, "fill-duo": mo(0.4, dg("f", 2, 2)) + lopDang(D.f1, vong(0), "net") + lopDang(D.f0, vong(1), "net") + dac,
    },
  };
};
export default {
  y: "Điểm chọn nhảy vòng: nhân nhún lên trong vòng của nó, hai vòng há miệng về phía nhau, nhân rơi tọt sang vòng kia làm vòng ấy lún xuống, rồi bị tung ngược về vòng cũ, hai miệng khép lại; ở hai bản Fill vòng dưới đang đầy nên nhân nhảy lên vòng trên rồi về",
  ...nhayVong(960, {
    nhan: `130S -.7, 165L -.7, ${roi(165, -0.7, 340, 10.8)}, 405O 12.2, 440L 12.2, 610G -.9, 665O -1.5, 800S .15, 900S 0`, nhan2: `130S 0, 165L 0, ${roi(165, 0, 340, 10.8)}, 405O 12, 440L 12, 610G -.5, 665O -1, 800S 0`,
    di: "170L 0, 270O -1, 430S 0, 606L 0, 665O -.9, 800S .2, 900S 0", den: "338L 0, 405O 1.4, 440L 1.4, 635S -.5, 745S .15, 850S 0",
    mieng: ["60L 0, 170S 56, 500L 56, 690S 0", "110L 0, 240S 56, 540L 56, 700S 0"],
    co: ["165L 1, 250S 1.2, 560L 1.2, 680S 1", "40L 1, 165S .4, 610L .4, 720G 1.03, 820S 1"],
    dong: ["606L 0, 665O -.8, 790S .25, 900S 0", "343L 0, 420O 1.2, 450L 1.2, 640S -.5, 750S .15, 860S 0"],
  }),
};
