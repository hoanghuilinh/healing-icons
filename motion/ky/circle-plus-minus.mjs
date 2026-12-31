import { spec, net, mang, khoet, AN } from "./_dung.mjs";
const VONG = "M12 21.6667C17.3387 21.6667 21.6667 17.3388 21.6667 12C21.6667 6.6612 17.3387 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6612 2.3333 12C2.3333 17.3388 6.6613 21.6667 12 21.6667Z", DIA = "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Z";
const CONG = "M12 6.6667V12.6667M15 9.6667H9", TRU = "M15 16.3333H9", DUR = 880;
// Lúc động, dấu trừ là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu quanh tâm, nên dài hơn lúc nghỉ mà độ dày và đầu tròn không đổi.
// Hai bản tô vẽ hai dấu dài hơn bản nét 0,25 mỗi đầu.
const NUA = 4, dong = (t) => `M${16 + t} 16.3333H${8 - t}`, CONGT = "M12 6.3333V13M15.3333 9.6667H8.6667", TRUT = "M15.3333 16.3333H8.6667";
// [lúc, đường cong, nửa chiều dài dấu trừ]
const MOC = [[0, "L", 3], [150, "O", 3.2667], [240, "G", 3.2667], [400, "S", 1.2], [430, "G", 1.2], [560, "O", 3.8667], [600, "G", 3.8667], [730, "G", 2.8933], [830, "G", 3]];
const theo = (f) => MOC.map(([t, e, h]) => `${t}${e} ${f(h).toFixed(4)}`).join(", ");
const den = (p, d, them = "") => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}" ${them}/>`;
const dau = (c) => net("cong", CONG, c) + net("yen", TRU, c) + net("tru", dong(0), c, AN);
const TRUDONG = { o: "12 16.3333", tx: theo((h) => h - NUA), ty: "240G 0, 400S .4667, 430G .4667, 560O 0", op: `0L 0, 1L 1, ${DUR - 3}L 1, ${DUR - 2}L 0` };
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật to một phần tư vòng, dấu trừ bên dưới bị dồn co ngắn lại, dấu cộng dịu xuống thì tới lượt dấu trừ kéo dài bật ra, vòng tròn nở nhẹ",
  spec: spec(DUR, {
    vong: { o: "12 12", s: "150O .97, 235G .97, 425S 1.07, 460G 1.07, 620G .99, 760G 1" },
    cong: { o: "12 9.6667", deu: 90, r: "145O -28, 180G -28, 400S 97, 440G 97, 580G 88.5, 710G 90", s: "145O .82, 180G .82, 335S 1.18, 400G 1.14, 440G 1.14, 580G .96, 710G 1", ty: "180G 0, 390O -.4667, 440G -.4667, 580G 0" },
    tru: { ...TRUDONG, d: theo((h) => 1 - h / NUA) }, trut: { ...TRUDONG, d: theo((h) => 1 - (h + .3333) / (NUA + .3333)) },
    yen: { o: "12 16.3333", op: `0L 1, 1L 0, ${DUR - 3}L 0, ${DUR - 2}L 1` },
  }, { tron: true }),
  ve: {
    outline: net("vong", VONG) + dau(2),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + net("vong", VONG) + dau(1),
    fill: khoet(den("cong", CONGT) + den("yen", TRUT) + den("trut", dong(.3333), AN), mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + net("cong", CONGT) + net("yen", TRUT) + net("trut", dong(.3333), 1, AN),
  },
};
