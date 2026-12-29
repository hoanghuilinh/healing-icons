import { spec, net, mang, mo, AN } from "./_dung.mjs";
// Sợi dây uốn chia ba khúc như paperclip: vòng trên, lưỡi trong, vòng ngoài, trượt dọc so với nhau mà dây vẫn liền.
// noi: hai đoạn chân nối, chỉ hiện trong lúc các khúc giãn xa nhau để dây không đứt; hẹp hơn dây 0,03 để mép không bị vẽ đậm hai lần.
const TREN = "M8.75 7.6V4.75a3 3 0 0 0-6 0V7.6", TRONG = "M5.75 5v6.75a1.5 1.5 0 0 0 3 0V7.5", NOI = "M2.75 6.6V9.2M8.75 6.6V9.2";
const TRENT = "M9.5 7.8V4.75c0-2.068-1.682-3.75-3.75-3.75S2 2.682 2 4.75V7.8h1.5V4.75c0-1.241 1.009-2.25 2.25-2.25S8 3.509 8 4.75V7.8z", TRONGT = "M8 7.5v4.25c0 .414-.336.75-.75.75s-.75-.336-.75-.75V5c0-.414-.336-.75-.75-.75S5 4.586 5 5v6.75c0 1.241 1.009 2.25 2.25 2.25s2.25-1.009 2.25-2.25V7.5z", NOIT = "M2.015 6.6H3.485V9.2H2.015zM8.015 6.6H9.485V9.2H8.015z";
/** Kẹp giấy của họ paperclip-<dấu>. mut: y đầu dây ngoài. phu(c): dấu. */
export const kepGiay = (mut, phu, noi = false) => {
  const phang = (s) => s.replace('linecap="round"', 'linecap="butt"');
  const day = phang(net("tren", TREN)) + (!noi ? "" : phang(net("noi", NOI, 1, AN)).replace(/(data-part="noi".*?stroke-width=")1.5/, "$11.47")) + net("trong", TRONG) + net("ngoai", `M2.75 7.5v4.25a4.5 4.5 0 0 0 9 0V${mut}`);
  const NGOAIT = `M2 7.5v4.25C2 14.645 4.355 17 7.25 17s5.25-2.355 5.25-5.25V${mut}c0-.414-.336-.75-.75-.75S11 ${mut - 0.414} 11 ${mut}v${11.75 - mut}c0 2.068-1.682 3.75-3.75 3.75S3.5 13.818 3.5 11.75V7.5z`;
  const khoi = (c) => mang("tren", TRENT, c) + (noi ? mang("noi", NOIT, c, AN) : "") + mang("trong", TRONGT, c) + mang("ngoai", NGOAIT, c);
  return { outline: day + phu(2), "outline-duo": day + phu(1), fill: khoi(1) + phu(2), "fill-duo": mo(0.4, khoi(2)) + phu(1) };
};
/** Mốc cho ba khúc: tren, trong, ngoai là chuỗi ty, kep là nghiêng cả kẹp. */
export const nayKep = (kep, tren, trong, ngoai) => {
  const k = (ty) => ({ o: "7.25 9", up: "kep", ty });
  return { kep, tren: k(tren), trong: k(trong), ngoai: k(ngoai) };
};
// Như file-minus: lúc động dấu trừ là một nét dài, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DUR = 860, DAI = 8, YEN = "M16.25 4.25H11.25", DONG = `M16.25 4.25H${16.25 - DAI}`;
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 11.25, 16.25], [150, "O", 12.75, 14.75], [195, "G", 12.75, 14.75], [360, "G", 10.75, 17.05], [430, "G", 10.75, 17.05], [590, "G", 11.45, 16.05], [740, "G", 11.25, 16.25]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
const TREN_LEN = "245L 0, 400G -.65, 460G -.65, 620G .3, 770G 0";
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra, kẹp giấy bị giãn theo: vòng trên vươn lên, vòng ngoài tụt xuống, lưỡi trong rút lên trễ hơn, rồi co về như lò xo",
  spec: spec(DUR, {
    tru: { o: "13.75 4.25", tx: theo((a, b) => b - 16.25), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
    yen: { o: "13.75 4.25", op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    noi: { o: "7.25 9", up: "kep", ty: TREN_LEN, op: "241L 0, 242L 1, 574L 1, 575L 0" },
    ...nayKep({ o: "5.75 4.75", r: "245L 0, 420G 6, 470G 6, 630G -1.5, 780G 0", tx: "245L 0, 400G -.6, 470G -.6, 630G .1, 780G 0" },
      TREN_LEN, "265L 0, 440G -1.1, 490G -1.1, 650G .1, 790G 0", "245L 0, 410G .65, 470G .65, 630G -.2, 780G 0"),
  }, { tron: true }),
  ve: kepGiay(7.75, (c) => net("yen", YEN, c) + net("tru", DONG, c, AN), true),
};
