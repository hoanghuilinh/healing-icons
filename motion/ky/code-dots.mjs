import { spec, net, mang, mo } from "./_dung.mjs";
const DUR = 820;
// Mỗi ngoặc là hai nét gặp nhau ở mũi nhọn; bóp vào thì hai cánh cụp, bị đẩy ra thì hai cánh xoè như lò xo.
const NGOAC = [["l", 2.3333, 7], ["p", 21.6667, 17]].map(([p, m, d]) => ["t", "d"].map((h) => [p + h, `M${m} 12L${d} ${h === "t" ? 6.3333 : 17.6667}`]));
const ngoac = (c) => NGOAC.flat().map(([p, d]) => net(p, d, c)).join("");
const CHAM = [7.6667, 12, 16.3333], cham = (c) => CHAM.map((x, i) => mang(`c${i + 1}`, `M${x} 11a1 1 0 1 0 0 2a1 1 0 1 0 0-2`, c)).join("");
/** Một ngoặc: h = -1 bên trái, 1 bên phải; T là lúc chấm sát nó bật lên đẩy tới. */
const day = (p, m, h, T) => {
  const tx = `130O ${-1 * h}, ${T}L ${-1 * h}, ${T + 145}S ${1.1733 * h}, ${T + 175}L ${1.1733 * h}, ${T + 330}G ${-0.2667 * h}, ${T + 450}G 0`;
  // Cánh trên bên trái mở ra là góc âm (quay ngược chiều kim đồng hồ quanh mũi).
  const r = (k) => `130O ${-2 * k}, ${T}L ${-2 * k}, ${T + 155}S ${10 * k}, ${T + 190}L ${10 * k}, ${T + 340}G ${-2 * k}, ${T + 460}G 0`;
  return { [p + "t"]: { o: `${m} 12`, tx, r: r(h) }, [p + "d"]: { o: `${m} 12`, tx, r: r(-h) } };
};
/** Chấm k: ép vào giữa, nhảy từ lúc T, cao h. */
const nhay = (k, T, h, ep) => ({
  o: `${CHAM[k]} 12`,
  tx: ep ? `130O ${ep}, ${T}L ${ep}, ${T + 270}L ${ep}, ${T + 440}G 0` : "10L 0",
  ty: `130O .6667, ${T}L .6667, ${T + 150}S ${-h}, ${T + 270}F 0, ${T + 320}O .4, ${T + 440}G 0`,
  sy: `130O .85, ${T}L .85, ${T + 55}O 1.18, ${T + 150}G 1, ${T + 270}F 1.12, ${T + 315}O .84, ${T + 440}G 1`,
  sx: `130O 1.1, ${T}L 1.1, ${T + 55}O .88, ${T + 150}G 1, ${T + 270}F .94, ${T + 315}O 1.12, ${T + 440}G 1`,
});
const T = [150, 225, 300];
export default {
  y: "Hai ngoặc bóp vào dồn ba chấm lại, ba chấm nhảy lần lượt thành làn sóng, chấm đầu đẩy ngoặc trái bật ra, chấm cuối đẩy ngoặc phải bật ra, rồi tất cả co về chỗ",
  spec: spec(DUR, {
    ...day("l", 2.3333, -1, T[0] + 15), ...day("p", 21.6667, 1, T[2] + 15),
    c1: nhay(0, T[0], 2.1333, 0.6667), c2: nhay(1, T[1], 3.4667, 0), c3: nhay(2, T[2], 2.1333, -0.6667),
  }),
  ve: {
    outline: ngoac(1) + cham(2),
    "outline-duo": ngoac(1) + cham(1),
    fill: ngoac(1) + cham(2),
    "fill-duo": mo(".4", ngoac(2)) + cham(1),
  },
};
