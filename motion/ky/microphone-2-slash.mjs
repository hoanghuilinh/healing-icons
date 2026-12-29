import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
const VACH = "M16 2L2 16", TREN = "M4.25 6.75V6A4.75 4.75 0 0 1 13.75 6V6.75";
const TRENT = "M4.25 7.5A.75 .75 0 0 1 3.5 6.75V6A5.5 5.5 0 0 1 14.5 6V6.75A.75 .75 0 0 1 13.75 7.5Z", TREND = "M4.75 7.5A.75 .75 0 0 1 4 6.75V5.5A5 5 0 0 1 14 5.5V6.75A.75 .75 0 0 1 13.25 7.5Z";
const DUOIT = "M2.75 9H15.25A.75 .75 0 0 1 15.25 10.5H14.5A5.5 5.5 0 0 1 9.75 15.949V17A.75 .75 0 0 1 8.25 17V15.949A5.5 5.5 0 0 1 3.5 10.5H2.75A.75 .75 0 0 1 2.75 9Z", DUOID = "M2.75 9H15.25A.75 .75 0 0 1 15.25 10.5H14V11A5 5 0 0 1 9.75 15.944V17A.75 .75 0 0 1 8.25 17V15.944A5 5 0 0 1 4 11V10.5H2.75A.75 .75 0 0 1 2.75 9Z";
const NEN = "M4.25 9.75H11.44L11.953 9.238L13.75 9.75V10.5A4.75 4.75 0 0 1 4.25 10.5Z";
// Khe hở rộng 1,5 nằm bên dưới phải vạch, dài ngắn cùng vạch: vạch rút tới đâu nửa dưới liền lại tới đó.
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="2.25" stroke-linecap="round" d="M16.795 2.795L2.795 16.795"/>';
// Outline Duo: lúc nửa dưới văng sang phải, mép nền đi theo đầu nét chứ không ở lại theo vạch.
const KHED = `<path data-part="khed" fill="none" stroke="#000" stroke-width="2.25" d="M16.795 2.795L2.795 16.795" ${AN}/>`;
// Hai nửa trượt qua vạch thì bị chặn ngay dưới thân vạch. Cung bên trái chỉ bị chặn khi vạch đã chém tới nơi.
const CHAN = '<path fill="#000" d="M20.45-2L-1.55 20H30V-2Z"/>', chan = (x, id = "") => khoet(CHAN, x, id);
const TRAI = "M4.976 13.024A4.7 4.7 0 0 1 4.25 10.5V9.75", NOI = "M7.32251 14.945A4.75 4.75 0 0 1 4.976 13.024";
const duoi = chan(net("ria", "M2.75 9.75H8.25"), "l") + khoet(`<path data-part="chot" fill="#000" d="M20.45-2L-1.55 20H30V-2Z" ${AN}/>`, net("ria", TRAI), "t")
  + net("noi", NOI, 1, AN) + net("duoi", "M13.75 9.75V10.5A4.75 4.75 0 0 1 7.322 14.945") + net("duoi", "M9 15.25V17") + net("duoi", "M12.4922 9.75H15.25");
const DUOI = { o: "9 10.5", tx: "170S -.3, 392L -.3, 492O 1.45, 525G 1.45, 700G -.18, 800G 0", ty: "392L 0, 492O -.2, 525G -.2, 700G 0" };
export default {
  y: "Vạch chéo rút ngược lên, vạch chém thẳng xuống xẻ mic làm hai: nửa trên bị giật sang trái ngả đầu trước, nửa dưới bật sang phải trễ một nhịp, rồi hai nửa khớp lại",
  spec: spec(860, {
    vach: { o: "9 9", d: "180S .34, 235L .34, 350F 0", tx: "180S .35, 235L .35, 350F -.4, 395O -.7, 610G .15, 750G 0", ty: "180S -.35, 235L -.35, 350F .4, 395O .7, 610G -.15, 750G 0" },
    tren: { o: "9 6", tx: "170S .3, 348L .3, 445O -1.5, 480G -1.5, 645G .18, 770G 0", ty: "348L 0, 445O -.3, 480G -.3, 645G 0", r: "170S 2, 348L 2, 445O -7, 480G -7, 645G 1.2, 770G 0" },
    duoi: DUOI,
    // Mẩu bên trái đã bị vạch chặn: chỉ nhích nhẹ để lỗ tam giác không khép thành đốm đen.
    ria: { ...DUOI, tx: "170S -.3, 392L -.3, 492O .3, 525G .3, 700G -.1, 800G 0" },
    noi: { ...DUOI, d: "0L 1, 105L 1, 175S 0, 290L 0, 332F 1", op: "0L 0, 105L 0, 106L 1, 331L 1, 332L 0" },
    khed: { ...DUOI, op: "0L 0, 392L 0, 393L 1, 640L 1, 641L 0" },
    chot: { o: "9 9", op: "0L 0, 352L 0, 353L 1, 750L 1, 751L 0" },
  }, { tron: true }),
  ve: {
    outline: duoi + chan(net("tren", TREN, 2)) + net("vach", VACH, 2),
    "outline-duo": khoet(KHE + KHED, mo(0.3, mang("duoi", NEN, 2) + chan(mang("ria", NEN, 2), "r")), "n") + duoi + chan(net("tren", TREN)) + net("vach", VACH),
    fill: khoet(KHE, mang("duoi", DUOIT), "n") + chan(mang("tren", TRENT, 2)) + net("vach", VACH, 2),
    "fill-duo": khoet(KHE, mang("duoi", DUOID), "n") + chan(mang("tren", TREND, 2, 'opacity=".4"')) + net("vach", VACH),
  },
};
