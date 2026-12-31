import { spec, net, mang, den, track } from "./_dung.mjs";
import { gap, tai, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
import { diemTheo, vienHo, netVien, dauNet, rai } from "./file-clip.mjs";
import { uon } from "./feather-2-plus.mjs";
const DAU = "M17.6667 23C18.7712 23 19.6667 22.1045 19.6667 21 19.6667 19.8955 18.7712 19 17.6667 19 16.5621 19 15.6667 19.8955 15.6667 21 15.6667 22.1045 16.5621 23 17.6667 23Z", DAUT = "M17.6667 18a3 3 0 1 0 0 6a3 3 0 1 0 0-6Z";
// Cờ chia hai khúc ở giữa để phất mềm; hai khúc nối nhau bằng đầu nét tròn.
const CUONG = "M19.6667 21V14.3333", CO1 = "M19.6667 14.3333C20.0893 14.764 20.64 15.256 21.3333 15.7293", CO2 = "M21.3333 15.7293C21.9333 16.1387 22.5053 16.4427 23 16.6667";
/** Nốt nhạc lắc quanh tâm đầu nốt. lac: góc lắc; go: đầu nốt nhấc (âm), gõ xuống (dương); dx: cả nốt dời ngang; co1, co2: góc cờ ở đỉnh cuống và giữa cờ, dương là cụp xuống; than: trang giấy. */
export const notLac = (dur, { lac, go, dx, co1, co2, than }) => {
  const { doan } = uon(dur, [[17.6667, 21, lac, go], [19.6667, 14.3333, co1], [21.3333, 15.7293, co2]], [0, 1]), X = track("tx", dx, dur);
  // Dời ngang cộng thẳng vào từng khúc, lấy mẫu mỗi khung hình.
  const [not, c1, c2] = doan.map((p) => { const g = (k) => (p[k] ? track(k, p[k], dur) : [[0, 0, null], [dur, 0, null]]), T = g("tx"), Y = g("ty"), R = g("r"), n = Math.round(dur * 0.06), moc = [...new Set([...Array.from({ length: n + 1 }, (_, i) => +((dur * i) / n).toFixed(2)), 2, dur - 3, dur - 1])].sort((a, b) => a - b), f = (h) => moc.map((t) => `${t}L ${h(t).toFixed(4)}`).join(", "); return { o: p.o, tx: f((t) => tai(T, t) + tai(X, t)), ty: f((t) => tai(Y, t)), r: f((t) => tai(R, t)) }; });
  const M = [not, c1, c2].map((p) => diemTheo(dur, p)), C = rai(CUONG, 0.5), F1 = rai(CO1, 0.4), F2 = rai(CO2, 0.4);
  const ho = (t) => { const m = M.map((f) => f(t)); return [{ d: [[17.6667, 21]].map(m[0]), r: 5 }, { d: C.map(m[0]), r: 3 }, { d: F1.map(m[1]), r: 3 }, { d: F2.map(m[2]), r: 3 }]; }, chu = (x, khe) => dauNet(dur, { than, duong: `M7.6667 13H${x}`, dau: [x, 13], ho, khe });
  return { than, not, co1: c1, co2: c2, chu: chu(13.6667, 1.6), ...vienHo(dur, { than, phai: [20.3333, 10.3965], duoi: [11.734, 21.6667], ho }) };
};
// Khoảng hở quanh nốt; phía phải và phía dưới nốt mở hẳn ra ngoài trang.
const HO = den("not", "M17.6667 16a5 5 0 1 0 0 10a5 5 0 1 0 0-10Z") + den("not", "M19.6667 14.3333H30V40H6L17.6667 21Z") + netDen("not", CUONG, 6) + netDen("co1", CO1, 6) + netDen("co2", CO2, 6) + den("co2", "M21.3333 15.7293L23 13.7H30V24H21.3333Z");
const VIEN = "M20.3333 10.3965V8.8855C20.3333 8.532 20.1933 8.1921 19.9427 7.9428L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H11.734", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667";
const co = (c) => net("not", CUONG, c) + net("co1", CO1, c) + net("co2", CO2, c), DUR = 960;
export default {
  y: "Nốt nhạc ngả về trái theo nhịp rồi lắc trả sang phải và gõ đầu nốt xuống, lắc thêm một nhịp nhỏ, cờ phất trễ như dải vải, tờ giấy gật gù nghiêng theo nốt, tới phách gõ thì khuỵu xuống một cái",
  spec: spec(DUR, {
    ...notLac(DUR, {
      lac: "125O 4, 150L 4, 330S -18, 520S 4, 690S -5, 840S 0", go: `2L -.12, 150O -.2, 330S -1, 460F -.12, 570S -.5, 690S -.14, ${DUR - 3}L -.14, ${DUR - 1}L 0`, dx: `2L -.14, 125O -.9, 330S -1.3, 520S -1.1, 700S -.75, 850S -.18, ${DUR - 3}L -.14, ${DUR - 1}L 0`,
      co1: "150O -4, 260S 13, 400S -13, 575S 9, 740S -4, 890S 0", co2: "175O -4, 290S 13, 430S -13, 605S 9, 765S -4, 905S 0",
      than: { o: "10 22.6667", r: "160L 0, 360S -5, 555S 3, 725S -1, 870S 0", sy: "160L 1, 360S 1.02, 460S 1, 540O .925, 700S 1.015, 850S 1", sx: "460L 1, 540O 1.03, 700S .995, 850S 1" },
    }),
    ...gap(DUR, "190L 1, 330S 1.12, 540S .5, 700S 1.1, 890S 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", L1) + net("chu", L2) + netVien(VIEN) + co(2) + net("not", DAU, 2),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", L1) + net("chu", L2) + netVien(VIEN) + mang("not", DAU, 2, 'opacity=".3"') + co(1) + net("not", DAU),
    fill: trangTo(HO + netDen("than", L1) + netDen("chu", L2)) + co(2) + mang("not", DAUT, 2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("chu", L2) + co(1) + mang("not", DAUT),
  },
};
