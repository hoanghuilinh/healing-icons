import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// ---- Dùng chung cho image-<dấu> có dấu ở góc trên phải (image-minus, image-plus) ----
// Tranh như image.mjs: sườn núi vẽ dài thêm theo đúng độ dốc rồi cắt theo khung, nên núi lên xuống mà chân núi luôn liền khung; mặt trời khuất sau núi, chừa một khe.
const KHUNG = "M4.75 2.75h8.5a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-8.5a2 2 0 0 1-2-2v-8.5a2 2 0 0 1 2-2z", TROI = "M4.75 2h8.5a2.75 2.75 0 0 1 2.75 2.75v8.5a2.75 2.75 0 0 1-2.75 2.75h-8.5a2.75 2.75 0 0 1-2.75-2.75v-8.5a2.75 2.75 0 0 1 2.75-2.75z";
const SUON = "M1.4 17.351L9.836 8.914c.781-.781 2.047-.781 2.828 0L19 15.25", NUI = SUON + "V22H1.4z", NUIF = "M.8 16.889L9.305 8.384c1.073-1.072 2.817-1.072 3.889 0L19 14.189V22H.8z", NUID = "M.8 17.89L9.30667 9.38367C10.3806 8.30977 12.1214 8.30977 13.1953 9.38367L19 15.188V22H.8z";
const TRON = "M6.25 8.5a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5";
const trong = (k) => den("khung", `M-40-40h98v98h-98z${k}`, 'fill-rule="evenodd"');
const matTroi = (nui, khe) => khoet(den("nui", nui, `stroke="#000" stroke-width="${khe}"`), mang("troi", TRON), "t");
// Viền khung chạy từ góc trên trái ngược kim đồng hồ tới đầu phải (y = phai); đoạn cạnh trên tới đầu trên (x = tren) là một nét thẳng riêng ("vien" ở hai bản Outline, "vienT" ở Fill, đi theo "khung") để lùi được mà nét không bị hụt.
const GOC = 5.6, thanh = (phai) => `M6.2 2.75H4.75C3.6455 2.75 2.75 3.6455 2.75 4.75V13.25C2.75 14.3545 3.6455 15.25 4.75 15.25H13.25C14.3545 15.25 15.25 14.3545 15.25 13.25V${phai}`, vien = (id, [tren, phai]) => net("khung", thanh(phai)) + net(id, `M${tren} 2.75H${GOC}`);
/** Track cho hai nét viền: moc là danh sách [lúc, đường cong, đầu trên lùi về bên trái bao nhiêu đơn vị]. */
export const lui = (moc, m) => Object.fromEntries([["vien", m.vien], ["vienT", m.vienT]].map(([n, v]) => [n, { o: "9 9", up: "khung", d: moc.map(([t, e, x]) => `${t}${e} ${(-x / (v[0] - GOC)).toFixed(5)}`).join(", ") }]));
/** Bốn style. m: { vien: [tren, phai], vienT: [tren, phai] }; ho: khoảng hở ở Fill Duo; dau(màu, style). Bộ phận: khung, vien, vienT, nui, troi. */
export const veTranh = (m, ho, dau) => ({
  outline: khoet(trong(KHUNG), net("nui", SUON)) + matTroi(NUI, 3.7) + vien("vien", m.vien) + dau(2, "outline"),
  "outline-duo": khoet(trong(KHUNG), mang("nui", NUI, 2, 'opacity=".3"') + net("nui", SUON)) + matTroi(NUI, 3.7) + vien("vien", m.vien) + dau(1, "outline-duo"),
  fill: khoet(trong(KHUNG), mang("nui", NUIF)) + matTroi(NUIF, 2.2) + vien("vienT", m.vienT) + dau(2, "fill"),
  "fill-duo": khoet(ho, mang("khung", TROI, 2, 'opacity=".4"'), "h") + khoet(trong(TROI), mang("nui", NUID)) + matTroi(NUID, 2.2) + dau(1, "fill-duo"),
});

const M = { vien: [8.922, 6.75], vienT: [8.928, 9.0728] };
// Như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DUR = 880, DAI = 9, YEN = "M16.75 3.75H11.75", DONG = `M16.75 3.75H${16.75 - DAI}`;
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 11.75, 16.75], [160, "O", 13.35, 15.45], [205, "G", 13.35, 15.45], [350, "F", 9.5, 17.1], [440, "O", 8.6, 17.15], [480, "G", 8.6, 17.15], [650, "G", 12.05, 16.65], [780, "G", 11.75, 16.75]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
const HO = netDen("yen", YEN, 4.5) + netDen("tru", DONG, 4.5, AN) + den("khung", "M13.4 1V5.7H17V1z");
export default {
  y: "Dấu trừ co ngắn rồi kéo dài bật ra, đẩy lùi mép khung làm bức tranh ngả ra sau, núi hụp xuống, mặt trời tụt theo trễ hơn, rồi tất cả trồi về chỗ",
  spec: spec(DUR, {
    tru: { o: "14.25 3.75", tx: theo((a, b) => b - 16.75), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
    yen: { o: "14.25 3.75", op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    khung: { o: "3 16", r: "300L 0, 450O -3.5, 485L -3.5, 660G .8, 800G 0", tx: "300L 0, 450O -.4, 485L -.4, 660G .1, 800G 0", ty: "300L 0, 450O .4, 485L .4, 660G 0" },
    ...lui([[300, "L", 0], [350, "L", 0.55], [440, "O", 1.7], [480, "L", 1.7], [640, "G", 0]], M),
    nui: { o: "9 15", up: "khung", ty: "310L 0, 480S 1.9, 510L 1.9, 690G -.3, 820G 0" },
    troi: { o: "6.25 7.25", up: "khung", ty: "340L 0, 520S 1.7, 545L 1.7, 720G -.3, 840G 0" },
  }, { tron: true }),
  ve: veTranh(M, HO, (c) => net("yen", YEN, c) + net("tru", DONG, c, AN)),
};
