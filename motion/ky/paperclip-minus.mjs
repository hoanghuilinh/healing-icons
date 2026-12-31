import { spec, net, mang, mo, AN } from "./_dung.mjs";
// Sợi dây uốn chia ba khúc như paperclip: vòng trên, lưỡi trong, vòng ngoài, trượt dọc so với nhau mà dây vẫn liền.
// noi: hai đoạn chân nối, chỉ hiện trong lúc các khúc giãn xa nhau để dây không đứt; hẹp hơn dây 0,03 để mép không bị vẽ đậm hai lần.
const TREN = "M11.6667 10.1333V6.3333a4 4 0 0 0-8 0V10.1333", TRONG = "M7.6667 6.6667v9a2 2 0 0 0 4 0V10", NOI = "M3.6667 8.8V12.2667M11.6667 8.8V12.2667";
const TRENT = "M12.6667 10.4V6.3333c0-2.7573-2.2427-5-5-5S2.6667 3.576 2.6667 6.3333V10.4h2V6.3333c0-1.6547 1.3453-3 3-3S10.6667 4.6787 10.6667 6.3333V10.4z", TRONGT = "M10.6667 10v5.6667c0 .552-.448 1-1 1s-1-.448-1-1V6.6667c0-.552-.448-1-1-1S6.6667 6.1147 6.6667 6.6667v9c0 1.6547 1.3453 3 3 3s3-1.3453 3-3V10z", NOIT = "M2.6867 8.8H4.6467V12.2667H2.6867zM10.6867 8.8H12.6467V12.2667H10.6867z";
/** Kẹp giấy của họ paperclip-<dấu>. mut: y đầu dây ngoài. phu(c): dấu. */
export const kepGiay = (mut, phu, noi = false) => {
  const phang = (s) => s.replace('linecap="round"', 'linecap="butt"');
  const day = phang(net("tren", TREN)) + (!noi ? "" : phang(net("noi", NOI, 1, AN)).replace(/(data-part="noi".*?stroke-width=")2/, "$11.96")) + net("trong", TRONG) + net("ngoai", `M3.6667 10v5.6667a6 6 0 0 0 12 0V${mut}`);
  const NGOAIT = `M2.6667 10v5.6667C2.6667 19.5267 5.8067 22.6667 9.6667 22.6667s7-3.14 7-7V${mut}c0-.552-.448-1-1-1S14.6667 ${mut - 0.552} 14.6667 ${mut}v${15.6667 - mut}c0 2.7573-2.2427 5-5 5S4.6667 18.424 4.6667 15.6667V10z`;
  const khoi = (c) => mang("tren", TRENT, c) + (noi ? mang("noi", NOIT, c, AN) : "") + mang("trong", TRONGT, c) + mang("ngoai", NGOAIT, c);
  return { outline: day + phu(2), "outline-duo": day + phu(1), fill: khoi(1) + phu(2), "fill-duo": mo(0.4, khoi(2)) + phu(1) };
};
/** Mốc cho ba khúc: tren, trong, ngoai là chuỗi ty, kep là nghiêng cả kẹp. */
export const nayKep = (kep, tren, trong, ngoai) => {
  const k = (ty) => ({ o: "9.6667 12", up: "kep", ty });
  return { kep, tren: k(tren), trong: k(trong), ngoai: k(ngoai) };
};
// Như file-minus: lúc động dấu trừ là một nét dài, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DUR = 860, DAI = 10.6667, YEN = "M21.6667 5.6667H15", DONG = `M21.6667 5.6667H${21.6667 - DAI}`;
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 15, 21.6667], [150, "O", 17, 19.6667], [195, "G", 17, 19.6667], [360, "G", 14.3333, 22.7333], [430, "G", 14.3333, 22.7333], [590, "G", 15.2667, 21.4], [740, "G", 15, 21.6667]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
const TREN_LEN = "245L 0, 400G -.8667, 460G -.8667, 620G .4, 770G 0";
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra, kẹp giấy bị giãn theo: vòng trên vươn lên, vòng ngoài tụt xuống, lưỡi trong rút lên trễ hơn, rồi co về như lò xo",
  spec: spec(DUR, {
    tru: { o: "18.3333 5.6667", tx: theo((a, b) => b - 21.6667), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
    yen: { o: "18.3333 5.6667", op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    noi: { o: "9.6667 12", up: "kep", ty: TREN_LEN, op: "241L 0, 242L 1, 574L 1, 575L 0" },
    ...nayKep({ o: "7.6667 6.3333", r: "245L 0, 420G 6, 470G 6, 630G -1.5, 780G 0", tx: "245L 0, 400G -.8, 470G -.8, 630G .1333, 780G 0" },
      TREN_LEN, "265L 0, 440G -1.4667, 490G -1.4667, 650G .1333, 790G 0", "245L 0, 410G .8667, 470G .8667, 630G -.2667, 780G 0"),
  }, { tron: true }),
  ve: kepGiay(10.3333, (c) => net("yen", YEN, c) + net("tru", DONG, c, AN), true),
};
