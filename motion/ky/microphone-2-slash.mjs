import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
const VACH = "M21.3333 2.6667L2.6667 21.3333", TREN = "M5.6667 9V8A6.3333 6.3333 0 0 1 18.3333 8V9";
const TRENT = "M5.6667 10A1 1 0 0 1 4.6667 9V8A7.3333 7.3333 0 0 1 19.3333 8V9A1 1 0 0 1 18.3333 10Z", TREND = "M6.3333 10A1 1 0 0 1 5.3333 9V7.3333A6.6666 6.6666 0 0 1 18.6667 7.3333V9A1 1 0 0 1 17.6667 10Z";
const DUOIT = "M3.6667 12H20.3333A1 1 0 0 1 20.3333 14H19.3333A7.3333 7.3333 0 0 1 13 21.2653V22.6667A1 1 0 0 1 11 22.6667V21.2653A7.3333 7.3333 0 0 1 4.6667 14H3.6667A1 1 0 0 1 3.6667 12Z", DUOID = "M3.6667 12H20.3333A1 1 0 0 1 20.3333 14H18.6667V14.6667A6.6667 6.6667 0 0 1 13 21.2587V22.6667A1 1 0 0 1 11 22.6667V21.2587A6.6667 6.6667 0 0 1 5.3333 14.6667V14H3.6667A1 1 0 0 1 3.6667 12Z";
const NEN = "M5.6667 13H15.2533L15.9373 12.3173L18.3333 13V14A6.3333 6.3333 0 0 1 5.6667 14Z";
// Khe hở rộng 1,5 nằm bên dưới phải vạch, dài ngắn cùng vạch: vạch rút tới đâu nửa dưới liền lại tới đó.
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" d="M22.3933 3.7267L3.7267 22.3933"/>';
// Outline Duo: lúc nửa dưới văng sang phải, mép nền đi theo đầu nét chứ không ở lại theo vạch.
const KHED = `<path data-part="khed" fill="none" stroke="#000" stroke-width="3" d="M22.3933 3.7267L3.7267 22.3933" ${AN}/>`;
// Hai nửa trượt qua vạch thì bị chặn ngay dưới thân vạch. Cung bên trái chỉ bị chặn khi vạch đã chém tới nơi.
const CHAN = '<path fill="#000" d="M27.2667-2.6667L-2.0667 26.6667H40V-2.6667Z"/>', chan = (x, id = "") => khoet(CHAN, x, id);
const TRAI = "M6.6347 17.3653A6.2667 6.2667 0 0 1 5.6667 14V13", NOI = "M9.7633 19.9267A6.3333 6.3333 0 0 1 6.6347 17.3653";
const duoi = chan(net("ria", "M3.6667 13H11"), "l") + khoet(`<path data-part="chot" fill="#000" d="M27.2667-2.6667L-2.0667 26.6667H40V-2.6667Z" ${AN}/>`, net("ria", TRAI), "t")
  + net("noi", NOI, 1, AN) + net("duoi", "M18.3333 13V14A6.3333 6.3333 0 0 1 9.7627 19.9267") + net("duoi", "M12 20.3333V22.6667") + net("duoi", "M16.6563 13H20.3333");
const DUOI = { o: "12 14", tx: "170S -.4, 392L -.4, 492O 1.9333, 525G 1.9333, 700G -.24, 800G 0", ty: "392L 0, 492O -.2667, 525G -.2667, 700G 0" };
export default {
  y: "Vạch chéo rút ngược lên, vạch chém thẳng xuống xẻ mic làm hai: nửa trên bị giật sang trái ngả đầu trước, nửa dưới bật sang phải trễ một nhịp, rồi hai nửa khớp lại",
  spec: spec(860, {
    vach: { o: "12 12", d: "180S .34, 235L .34, 350F 0", tx: "180S .4667, 235L .4667, 350F -.5333, 395O -.9333, 610G .2, 750G 0", ty: "180S -.4667, 235L -.4667, 350F .5333, 395O .9333, 610G -.2, 750G 0" },
    tren: { o: "12 8", tx: "170S .4, 348L .4, 445O -2, 480G -2, 645G .24, 770G 0", ty: "348L 0, 445O -.4, 480G -.4, 645G 0", r: "170S 2, 348L 2, 445O -7, 480G -7, 645G 1.2, 770G 0" },
    duoi: DUOI,
    // Mẩu bên trái đã bị vạch chặn: chỉ nhích nhẹ để lỗ tam giác không khép thành đốm đen.
    ria: { ...DUOI, tx: "170S -.4, 392L -.4, 492O .4, 525G .4, 700G -.1333, 800G 0" },
    noi: { ...DUOI, d: "0L 1, 105L 1, 175S 0, 290L 0, 332F 1", op: "0L 0, 105L 0, 106L 1, 331L 1, 332L 0" },
    khed: { ...DUOI, op: "0L 0, 392L 0, 393L 1, 640L 1, 641L 0" },
    chot: { o: "12 12", op: "0L 0, 352L 0, 353L 1, 750L 1, 751L 0" },
  }, { tron: true }),
  ve: {
    outline: duoi + chan(net("tren", TREN, 2)) + net("vach", VACH, 2),
    "outline-duo": khoet(KHE + KHED, mo(0.3, mang("duoi", NEN, 2) + chan(mang("ria", NEN, 2), "r")), "n") + duoi + chan(net("tren", TREN)) + net("vach", VACH),
    fill: khoet(KHE, mang("duoi", DUOIT), "n") + chan(mang("tren", TRENT, 2)) + net("vach", VACH, 2),
    "fill-duo": khoet(KHE, mang("duoi", DUOID), "n") + chan(mang("tren", TREND, 2, 'opacity=".4"')) + net("vach", VACH),
  },
};
