import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// ---- Dùng chung cho image-<dấu> có dấu ở góc trên phải (image-minus, image-plus) ----
// Tranh như image.mjs: sườn núi vẽ dài thêm theo đúng độ dốc rồi cắt theo khung, nên núi lên xuống mà chân núi luôn liền khung; mặt trời khuất sau núi, chừa một khe.
const KHUNG = "M6.3333 3.6667h11.3333a2.6667 2.6667 0 0 1 2.6667 2.6667v11.3333a2.6667 2.6667 0 0 1-2.6667 2.6667h-11.3333a2.6667 2.6667 0 0 1-2.6667-2.6667v-11.3333a2.6667 2.6667 0 0 1 2.6667-2.6667z", TROI = "M6.3333 2.6667h11.3333a3.6667 3.6667 0 0 1 3.6667 3.6667v11.3333a3.6667 3.6667 0 0 1-3.6667 3.6667h-11.3333a3.6667 3.6667 0 0 1-3.6667-3.6667v-11.3333a3.6667 3.6667 0 0 1 3.6667-3.6667z";
const SUON = "M1.8667 23.1347L13.1147 11.8853c1.0413-1.0413 2.7293-1.0413 3.7707 0L25.3333 20.3333", NUI = SUON + "V29.3333H1.8667z", NUIF = "M1.0667 22.5187L12.4067 11.1787c1.4307-1.4293 3.756-1.4293 5.1853 0L25.3333 18.9187V29.3333H1.0667z", NUID = "M1.0667 23.8533L12.4089 12.5116C13.8408 11.0797 16.1619 11.0797 17.5937 12.5116L25.3333 20.2507V29.3333H1.0667z";
const TRON = "M8.3333 11.3333a1.6666 1.6666 0 1 0 0-3.3333 1.6666 1.6666 0 0 0 0 3.3333";
const trong = (k) => den("khung", `M-53.3333-53.3333h130.6667v130.6667h-130.6667z${k}`, 'fill-rule="evenodd"');
const matTroi = (nui, khe) => khoet(den("nui", nui, `stroke="#000" stroke-width="${khe}"`), mang("troi", TRON), "t");
// Viền khung chạy từ góc trên trái ngược kim đồng hồ tới đầu phải (y = phai); đoạn cạnh trên tới đầu trên (x = tren) là một nét thẳng riêng ("vien" ở hai bản Outline, "vienT" ở Fill, đi theo "khung") để lùi được mà nét không bị hụt.
const GOC = 7.4667, thanh = (phai) => `M8.2667 3.6667H6.3333C4.8607 3.6667 3.6667 4.8607 3.6667 6.3333V17.6667C3.6667 19.1393 4.8607 20.3333 6.3333 20.3333H17.6667C19.1393 20.3333 20.3333 19.1393 20.3333 17.6667V${phai}`, vien = (id, [tren, phai]) => net("khung", thanh(phai)) + net(id, `M${tren} 3.6667H${GOC}`);
/** Track cho hai nét viền: moc là danh sách [lúc, đường cong, đầu trên lùi về bên trái bao nhiêu đơn vị]. */
export const lui = (moc, m) => Object.fromEntries([["vien", m.vien], ["vienT", m.vienT]].map(([n, v]) => [n, { o: "12 12", up: "khung", d: moc.map(([t, e, x]) => `${t}${e} ${(-x / (v[0] - GOC)).toFixed(5)}`).join(", ") }]));
/** Bốn style. m: { vien: [tren, phai], vienT: [tren, phai] }; ho: khoảng hở ở Fill Duo; dau(màu, style). Bộ phận: khung, vien, vienT, nui, troi. */
export const veTranh = (m, ho, dau) => ({
  outline: khoet(trong(KHUNG), net("nui", SUON)) + matTroi(NUI, 4.9333) + vien("vien", m.vien) + dau(2, "outline"),
  "outline-duo": khoet(trong(KHUNG), mang("nui", NUI, 2, 'opacity=".3"') + net("nui", SUON)) + matTroi(NUI, 4.9333) + vien("vien", m.vien) + dau(1, "outline-duo"),
  fill: khoet(trong(KHUNG), mang("nui", NUIF)) + matTroi(NUIF, 2.9333) + vien("vienT", m.vienT) + dau(2, "fill"),
  "fill-duo": khoet(ho, mang("khung", TROI, 2, 'opacity=".4"'), "h") + khoet(trong(TROI), mang("nui", NUID)) + matTroi(NUID, 2.9333) + dau(1, "fill-duo"),
});

const M = { vien: [11.896, 9], vienT: [11.904, 12.0971] };
// Như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DUR = 880, DAI = 12, YEN = "M22.3333 5H15.6667", DONG = `M22.3333 5H${22.3333 - DAI}`;
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 15.6667, 22.3333], [160, "O", 17.8, 20.6], [205, "G", 17.8, 20.6], [350, "F", 12.6667, 22.8], [440, "O", 11.4667, 22.8667], [480, "G", 11.4667, 22.8667], [650, "G", 16.0667, 22.2], [780, "G", 15.6667, 22.3333]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
const HO = netDen("yen", YEN, 6) + netDen("tru", DONG, 6, AN) + den("khung", "M17.8667 1.3333V7.6H22.6667V1.3333z");
export default {
  y: "Dấu trừ co ngắn rồi kéo dài bật ra, đẩy lùi mép khung làm bức tranh ngả ra sau, núi hụp xuống, mặt trời tụt theo trễ hơn, rồi tất cả trồi về chỗ",
  spec: spec(DUR, {
    tru: { o: "19 5", tx: theo((a, b) => b - 22.3333), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
    yen: { o: "19 5", op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    khung: { o: "4 21.3333", r: "300L 0, 450O -3.5, 485L -3.5, 660G .8, 800G 0", tx: "300L 0, 450O -.5333, 485L -.5333, 660G .1333, 800G 0", ty: "300L 0, 450O .5333, 485L .5333, 660G 0" },
    ...lui([[300, "L", 0], [350, "L", 0.7333], [440, "O", 2.2667], [480, "L", 2.2667], [640, "G", 0]], M),
    nui: { o: "12 20", up: "khung", ty: "310L 0, 480S 2.5333, 510L 2.5333, 690G -.4, 820G 0" },
    troi: { o: "8.3333 9.6667", up: "khung", ty: "340L 0, 520S 2.2667, 545L 2.2667, 720G -.4, 840G 0" },
  }, { tron: true }),
  ve: veTranh(M, HO, (c) => net("yen", YEN, c) + net("tru", DONG, c, AN)),
};
