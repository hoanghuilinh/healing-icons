import { spec, track, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { VACH, chemXich, dai } from "./link-2-slash.mjs";
import { khung, tai } from "./file.mjs";
import { nuaTren, nuaDuoi } from "./pin-slash.mjs";
// ---- Ngôi sao star-2 (cánh nhọn) bị chém: "tren" là nửa trên dính với vạch, "duoi" là nửa mang cánh phải, há ra quanh bản lề ở đầu dưới trái vết cắt.
// Hai đoạn viền "n1" (cạnh trên cánh phải) và "n2" (chân trái) chỉ mọc ra lúc vạch đã rút, thu lại khi lưỡi chém tới. ----
const NEN = "M12 2.9136L14.2033 9.6667L21.3333 9.6667L15.5651 13.8856L17.7683 20.6667L12 16.4757L6.2317 20.6667L8.4349 13.8856L2.6667 9.6667L9.7967 9.6667Z";
const KHOI = "m22.2839 9.3561c-.1341-.4115-.5176-.6895-.9505-.6895h-6.4043l-1.9785-6.0632c-.1341-.4115-.5176-.6901-.9505-.6901s-.8164.2787-.9505.6901l-1.9785 6.0632H2.6667c-.4329 0-.8164.278-.9505.6895s.0111.862.36 1.1179l5.1836 3.7911-1.9792 6.0924c-.1335.4121.0131.8639.3633 1.1185.3503.2539.8255.2539 1.1757 0l5.1804-3.7637 5.1804 3.7637c.1751.1269.3815.1908.5879.1908s.4128-.0639.5879-.1908c.3503-.2545.4968-.7064.3633-1.1185l-1.9792-6.0924 5.1836-3.7911c.3489-.2559.4941-.7064.36-1.1179Z";
const TREN = "M7.6267 16.3733L8.4349 13.8856L2.6667 9.6667L9.7967 9.6667L12 2.9136L14.2033 9.6667", DUOI = "M19.9896 9.6667L21.3333 9.6667L15.5651 13.8856L17.7683 20.6667L12.6837 16.9725";
const NOI = [["n1", "M19.9896 9.6667L14.2033 9.6667"], ["n2", "M12.6837 16.9725L12 16.4757L6.2317 20.6667L7.6267 16.3733"]];
const TAM = "12 12.699", DO = Math.PI / 180;
/** Bộ phận của sao bị chém, bản trong khung và bản tự do dùng chung. a, b: vạch bắt đầu chém, chém xong; nga: dãy mốc góc sao xoay quanh tâm một lần lúc vạch rút; ha: nửa dưới há ra bao nhiêu độ; giat: nửa trên và vạch giật ngược bao nhiêu độ; bl: bản lề; xa: dãy mốc cộng thêm cho vạch; ra: nửa dưới rời thêm ra bao xa (mỗi trục). */
export const chemSao = (dur, { a, b, nga, ha, giat, ra = 0, dai: D = 135, giu = 35, ve = 175, bl = [5, 19], xa = {} }) => {
  const V = chemXich(dur, 0.92, a, b), C = b - 12, N = track("r", nga, dur), N2 = V.len(4.4) + 34, [ox, oy] = TAM.split(" ").map(Number);
  const van = (g) => track("r", `${C}L 0, ${C + D}O ${g}, ${C + D + giu}L ${g}, ${C + D + giu + ve}G ${-g * 0.1}, ${C + D + giu + ve + 105}G 0`, dur), H = van(ha), G = van(-giat), R = van(ra);
  // Xoay quanh tâm sao (N) rồi há quanh bản lề (góc g): gộp thành một góc và một quãng dời.
  const nua = (g, r = () => 0) => (t) => { const v = tai(g, t), c = Math.cos(v * DO), s = Math.sin(v * DO), x = ox - bl[0], y = oy - bl[1]; return { r: v + tai(N, t), tx: x * c - y * s - x + r(t), ty: x * s + y * c - y + r(t) }; };
  const duoi = nua(H, (t) => tai(R, t)), tren = nua(G), rieng = (f) => (t) => { const k = f(t); return { r: k.r - tai(N, t), tx2: k.tx, ty2: k.ty }; };
  const noi = (tu, toi, moc, thu) => { const u = V.len(tu), v = V.xuong(toi) - 6; return { o: TAM, up: "duoi", d: `0L 1, ${u}L 1, ${u + moc}O 0, ${v}L 0, ${v + thu}L 1`, op: `0L 0, ${u}L 0, ${u + 1}L 1, ${v + thu}L 1, ${v + thu + 1}L 0` }; };
  return { tren: khung(dur, TAM, undefined, tren), duoi: khung(dur, TAM, undefined, duoi), hat: khung(dur, TAM, undefined, rieng(tren)), vach: { ...V.vach, up: "hat", ...xa },
    // Khe hở đi theo vạch cho tới lúc chém xong, sau đó há theo nửa dưới.
    khe: { ...khung(dur, TAM, undefined, rieng(duoi)), d: V.vach.d, tx: V.vach.tx, ty: V.vach.ty, ...xa },
    // Nền nhạt nửa dưới của Outline Duo (lúc nghỉ không có) sáng dần lên ngay sau vạch rút, tắt dần ngay sau lưỡi chém. chan: chân trái chưa có viền thì chưa tô.
    nen: { o: TAM, up: "duoi", op: `0L 0, ${N2 - 34}L 0, ${N2 + 8}L 1, ${V.xuong(11)}L 1, ${V.xuong(11) + 42}L 0` }, chan: { o: TAM, up: "duoi", op: `0L 1, ${N2}L 1, ${N2 + 1}L 0, ${V.xuong(9.6) - 6}L 0, ${V.xuong(9.6) - 5}L 1` }, n1: noi(12.6, 14.2, 60, 26), n2: noi(4.4, 9.6, 70, 34) };
};
const CHAN = den("chan", "M12.7 16.97L12 16.45V16.4L7.6 16.35H4V22H12.7Z");
const vien = net("tren", TREN) + net("duoi", DUOI) + NOI.map(([p, d]) => net(p, d, 1, AN)).join(""), DUR = 820;
export default {
  y: "Vạch rút về góc cho ngôi sao liền lại và vặn mình quanh tâm, vừa xoay về thẳng thì vạch chém phập xuống từ phía trên, cánh phải bị bổ rời gục há ra quanh vết cắt, nửa trên giật ngược lên, rồi hai mảnh khép lại",
  spec: spec(DUR, chemSao(DUR, { a: 270, b: 360, nga: "50L 0, 195S -10, 228L -10, 334S 0", ha: 9.5, giat: 3 }), { tron: true }),
  ve: {
    outline: vien + net("vach", VACH, 2),
    "outline-duo": mo(0.3, nuaTren(NEN, 2, "a", CHAN), khoet(CHAN + den("duoi", "M62.87 -40L-40 62.87V-40Z") + dai("khe", -4, 3), mang("nen", NEN, 2, AN), "b")) + vien + net("vach", VACH),
    fill: nuaTren(KHOI, 1) + nuaDuoi(KHOI, 1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, nuaTren(KHOI, 2), nuaDuoi(KHOI, 2)) + net("vach", VACH),
  },
};
