import { spec, net, mang, khoet, AN } from "./_dung.mjs";
const VONG = "M9 16.25C13.004 16.25 16.25 13.0041 16.25 9C16.25 4.9959 13.004 1.75 9 1.75C4.996 1.75 1.75 4.9959 1.75 9C1.75 13.0041 4.996 16.25 9 16.25Z", DIA = "M9 1C4.589 1 1 4.589 1 9s3.589 8 8 8 8-3.589 8-8S13.411 1 9 1Z";
const CONG = "M9 5V9.5M11.25 7.25H6.75", TRU = "M11.25 12.25H6.75", DUR = 880;
// Lúc động, dấu trừ là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu quanh tâm, nên dài hơn lúc nghỉ mà độ dày và đầu tròn không đổi.
// Hai bản tô vẽ hai dấu dài hơn bản nét 0,25 mỗi đầu.
const NUA = 3, dong = (t) => `M${12 + t} 12.25H${6 - t}`, CONGT = "M9 4.75V9.75M11.5 7.25H6.5", TRUT = "M11.5 12.25H6.5";
// [lúc, đường cong, nửa chiều dài dấu trừ]
const MOC = [[0, "L", 2.25], [150, "O", 2.45], [240, "G", 2.45], [400, "S", .9], [430, "G", .9], [560, "O", 2.9], [600, "G", 2.9], [730, "G", 2.17], [830, "G", 2.25]];
const theo = (f) => MOC.map(([t, e, h]) => `${t}${e} ${f(h).toFixed(4)}`).join(", ");
const den = (p, d, them = "") => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}" ${them}/>`;
const dau = (c) => net("cong", CONG, c) + net("yen", TRU, c) + net("tru", dong(0), c, AN);
const TRUDONG = { o: "9 12.25", tx: theo((h) => h - NUA), ty: "240G 0, 400S .35, 430G .35, 560O 0", op: `0L 0, 1L 1, ${DUR - 3}L 1, ${DUR - 2}L 0` };
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật to một phần tư vòng, dấu trừ bên dưới bị dồn co ngắn lại, dấu cộng dịu xuống thì tới lượt dấu trừ kéo dài bật ra, vòng tròn nở nhẹ",
  spec: spec(DUR, {
    vong: { o: "9 9", s: "150O .97, 235G .97, 425S 1.07, 460G 1.07, 620G .99, 760G 1" },
    cong: { o: "9 7.25", deu: 90, r: "145O -28, 180G -28, 400S 97, 440G 97, 580G 88.5, 710G 90", s: "145O .82, 180G .82, 335S 1.18, 400G 1.14, 440G 1.14, 580G .96, 710G 1", ty: "180G 0, 390O -.35, 440G -.35, 580G 0" },
    tru: { ...TRUDONG, d: theo((h) => 1 - h / NUA) }, trut: { ...TRUDONG, d: theo((h) => 1 - (h + .25) / (NUA + .25)) },
    yen: { o: "9 12.25", op: `0L 1, 1L 0, ${DUR - 3}L 0, ${DUR - 2}L 1` },
  }, { tron: true }),
  ve: {
    outline: net("vong", VONG) + dau(2),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + net("vong", VONG) + dau(1),
    fill: khoet(den("cong", CONGT) + den("yen", TRUT) + den("trut", dong(.25), AN), mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + net("cong", CONGT) + net("yen", TRUT) + net("trut", dong(.25), 1, AN),
  },
};
