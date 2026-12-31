import { spec, net, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { theo } from "./pin-pen.mjs";
import { veThietKe, neGiay } from "./design-file-download.mjs";
// Tờ giấy ở đây lệch trái 0,6667 so với design-file-download: dời hình và gốc xoay của phần dùng chung.
const X = -0.6667, CONG = "M19.6667 15.6667V22.3333M23 19H16.3333", CHO = { phai: 11.7279, day: 14.0362 };
const TRON = "M19.6667 14.9a4.1 4.1 0 1 0 0 8.2a4.1 4.1 0 1 0 0-8.2";
const f4 = (v) => +v.toFixed(5), doiD = (d) => d.replace(/([MLHVC])([^MLHVCZ]*)/g, (_, c, s) => c + (s.match(/-?[\d.]+/g) ?? []).map((v, i) => (c === "H" || (c !== "V" && i % 2 === 0) ? f4(+v + X) : +v)).join(" "));
const doiX = (h) => h.replace(/(data-part="(?:than|vien|canh|tamgiac|tron|vuong)"[^>]*? d=")([^"]*)/g, (_, a, d) => a + doiD(d));
/** Dấu cộng xoay bật, tờ giấy treo ở mép trên bị đẩy đáy sang trái. quang: khoảng hở tròn quanh dấu, lúc nghỉ nằm lọt trong khoảng hở chữ thập (giu); quang nở trùm lên thì giu thu lại, nên lúc dấu xoay mép giấy chỉ là một cung trơn. quangm: cũng khoảng hở tròn ấy nhưng đi theo tờ giấy, chỉ ở Outline Duo, để mặt nhạt không thò quá hai đầu nét viền.
 * no: [lúc nở xong, lúc bắt đầu xẹp, lúc xẹp xong, cỡ]. */
export const congGiay = (dur, k, than, [a, b, c, to], khe) => {
  const dau = { o: "19.6667 19", deu: 90, ...k }, M = theo(dur, dau), lech = (t) => { const m = M(t); return Object.assign((p) => { const [x, y] = m(p); return [x - X, y]; }, { s: m.s }); };
  const o = than.o.split(" ").map(Number), { canh, vien } = neGiay(dur, { ...than, o: `${o[0] - X} ${o[1]}` }, CHO, (t) => { const m = lech(t); return [[[19.6667, 15.6667], [19.6667, 22.3333]], [[23, 19], [16.3333, 19]]].map((d) => ({ d: d.map(m), r: m.s })); }, khe);
  const no = `${a}O ${to}, ${b}L ${to}, ${c}G 1`;
  return { dau, than, canh: { ...canh, o: than.o }, vien: { ...vien, o: than.o }, quang: { o: dau.o, tx: k.tx, ty: k.ty, s: no }, quangm: { o: dau.o, up: "than", s: no }, giu: { o: dau.o, s: `${a}L 1, ${a + 60}S .05, ${b - 75}L .05, ${b - 10}S 1` } };
};
/** Ba hình bị luồng xoay hất về phía xa dấu, từ gần tới xa: vuông lăn ngược một phần tư vòng sang trái, tròn bị bóp lại rồi phồng ra, tam giác bật nghiêng sau cùng. n: hệ số quãng đi. */
export const hatHinh = (T, { tre = 45, n = 1, lac = 20, bop = 0.76, dai = 1 } = {}) => {
  const m = (i, x) => Math.round(T + i * tre + x * dai), f = (i, v, q = -0.18) => `${m(i, 0)}L 0, ${m(i, 130)}O ${+(v * n).toFixed(3)}, ${m(i, 175)}L ${+(v * n).toFixed(3)}, ${m(i, 300)}G ${+(v * q * n).toFixed(3)}, ${m(i, 390)}G 0`;
  return {
    vuong: { o: "9 15.6667", up: "than", deu: 90, tx: f(0, -1.3), ty: f(0, 0.3), r: `${m(0, 0)}L 0, ${m(0, 230)}S -97, ${m(0, 380)}G -90` },
    tron: { o: "14 10.6667", up: "than", tx: f(1, -0.35), ty: f(1, -0.4), s: `${m(1, 0)}L 1, ${m(1, 130)}O ${bop}, ${m(1, 170)}L ${bop}, ${m(1, 290)}O 1.06, ${m(1, 390)}G 1` },
    tamgiac: { o: "7.2867 9", up: "than", tx: f(2, -0.5), ty: f(2, -1.1), r: f(2, -lac / n) },
  };
};
const DUR = 880;
export default {
  y: "Dấu cộng vặn ngược thu nhỏ rồi bật to xoay một phần tư vòng, đẩy đáy tờ giấy đánh sang trái như tờ giấy treo ở mép trên, ba hình trên giấy bị hất ra xa dấu lần lượt: vuông lăn ngược, tròn bóp lại rồi phồng, tam giác bật nghiêng, rồi tất cả về chỗ",
  spec: spec(DUR, {
    ...congGiay(DUR, {
      // Dấu sát mép 24: lúc động giữ lùi vào 0,16.
      r: "140S -32, 185L -32, 400S 98, 565G 87.5, 720G 90", s: "140O .8, 185L .8, 385O 1.14, 440L 1.14, 590G .96, 730G 1", tx: `2L -.16, 140G -.16, 375O -.75, 440L -.75, 600G -.16, ${DUR - 3}L -.16, ${DUR - 1}L 0`, ty: `140G 0, 375O -.35, 440L -.35, 600G 0`,
    }, { o: "10.6667 2.3333", r: "225L 0, 400O 6, 450L 6, 615G -1.4, 770G 0", tx: "225L 0, 400O .7, 450L .7, 615G -.15, 770G 0", ty: "225L 0, 400O -.35, 450L -.35, 615G 0" }, [130, 640, 770, 1.48]),
    ...hatHinh(250),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(veThietKe({ ...CHO, ho: netDen("giu", CONG, 6) + den("quang", TRON), giu: netDen("than", "M20.3333 15.6667V22.3333M23.6667 19H17", 6) + den("quangm", TRON) }, (c) => net("dau", CONG, c))).map(([s, h]) => [s, doiX(h)])),
};
