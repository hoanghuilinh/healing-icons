import { spec, net, mang, den, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
const NUT = { tt: [-1, -1], tp: [1, -1], dt: [-1, 1], dp: [1, 1] }, CANH = { tren: "M7.6667 5H16.3333", duoi: "M7.6667 19H16.3333", trai: "M5 7.6667V16.3333", phai: "M19 7.6667V16.3333" };
const O = (x, y, a, r) => `M${x - a + r} ${y - a}H${x + a - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + a - r}a${r} ${r} 0 0 1-${r} ${r}H${x - a + r}a${r} ${r} 0 0 1-${r}-${r}V${y - a + r}a${r} ${r} 0 0 1 ${r}-${r}Z`;
const o = (ve, a, r, ...k) => Object.entries(NUT).map(([n, [i, j]]) => ve(n, O(12 + 7 * i, 12 + 7 * j, a, r), ...k)).join("");
const canh = (c, them = "") => Object.entries(CANH).map(([n, d]) => net(n, d, c, them)).join("");
const CONG = "M12 9V15M15 12H9";
/** Bốn nút dạt ra (dương) hay co vào (âm) theo đường chéo, mỗi chiều `moc` đơn vị; bốn cạnh dài ngắn theo để hai đầu luôn nằm trong nút; cả khung vặn theo `r`. lac: mỗi nút tự lắc quanh tâm. */
export const khungNut = (dur, moc, r, lac) => {
  const D = doc("tx", moc, dur), n = Math.round(dur * 0.06), T = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n), ghi = (f) => T.map((t) => `${+t.toFixed(2)}L ${f(D(t)).toFixed(4)}`).join(", ");
  const di = (k) => ghi((d) => d * k), dai = ghi((d) => 1 + d / 5.3333);
  return {
    khung: { o: "12 12", r },
    ...Object.fromEntries(Object.entries(NUT).map(([k, [i, j]]) => [k, { o: `${12 + 7 * i} ${12 + 7 * j}`, up: "khung", tx: di(i), ty: di(j), ...(lac ? { r: lac } : {}) }])),
    tren: { o: "12 5", up: "khung", ty: di(-1), sx: dai }, duoi: { o: "12 19", up: "khung", ty: di(1), sx: dai },
    trai: { o: "5 12", up: "khung", tx: di(-1), sy: dai }, phai: { o: "19 12", up: "khung", tx: di(1), sy: dai },
    nen: { o: "12 12", up: "khung", s: ghi((d) => 1 + d / 7) },
  };
};
const DUR = 860;
export default {
  y: "Dấu cộng ở giữa vặn ngược kéo bốn nút góc co vào, rồi xoay bật một phần tư vòng đẩy bốn nút dạt nhẹ ra kéo căng bốn cạnh, cả khung ngả nhẹ ngược chiều lấy đà, vặn quá sang chiều xoay một chút rồi co về vuông vắn",
  spec: spec(DUR, {
    dau: { o: "12 12", deu: 90, r: "150O -24, 185L -24, 415S 97, 580G 87.5, 730G 90", s: "150O .75, 185L .75, 300G .97, 425O 1.32, 445L 1.32, 600G .95, 750G 1" },
    ...khungNut(DUR, "150O -.7, 190L -.7, 400G .72, 455L .72, 630G -.35, 780G 0", "150O -4, 190L -4, 410O 2.2, 460L 2.2, 640G -.6, 780G 0"),
  }, { tron: true }),
  ve: {
    outline: canh(2) + o(net, 2.6667, 1.3333) + net("dau", CONG, 2),
    "outline-duo": khoet(o(den, 2.6667, 1.3333), mang("nen", "M5 5H19V19H5Z", 2, 'opacity=".3"')) + canh(1) + o(net, 2.6667, 1.3333) + net("dau", CONG),
    fill: canh(2) + o(mang, 3, 1.9093) + net("dau", CONG, 2),
    "fill-duo": canh(2, 'opacity=".4"') + o(mang, 3, 1.6667) + net("dau", CONG),
  },
};
