import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { VACH, chemXich, dai, an } from "./link-2-slash.mjs";
// Dây xích chéo, vạch chém vuông góc với dây: hai mắt đang kéo căng thì đứt, giật thẳng ra hai góc, khúc thanh còn lại nảy vào trong mắt.
const DUR = 840, V = chemXich(DUR, 0.67, 245, 365), o = "9 9";
const MT = "M9.51898 4.94699C9.42198 4.73299 9.29196 4.52999 9.11496 4.35299L7.34695 2.58499C6.56595 1.80399 5.29998 1.80399 4.51898 2.58499L2.58697 4.51699C1.80597 5.29799 1.80597 6.56399 2.58697 7.34499L4.35498 9.11299C4.53098 9.28899 4.73397 9.41999 4.94897 9.51699";
const MD = "M13.5026 8.7406L15.416 10.654C16.197 11.435 16.197 12.701 15.416 13.482L13.484 15.414C12.703 16.195 11.437 16.195 10.656 15.414L8.74261 13.5006", TT = "M6.25098 6.25L9.00098 9", TT2 = "L10.1 10.1", TD = "M11.751 11.75L11.1221 11.1211", TD2 = "L9.4 9.4";
// Bản Fill Duo gốc vẽ hai mắt rộng hơn 0,25 và khúc thanh dưới dài hơn.
const MT2 = "M9.51898 4.94699C9.42198 4.73299 9.29196 4.52999 9.11496 4.35299L7.09695 2.33499C6.31595 1.55399 5.04998 1.55399 4.26898 2.33499L2.33697 4.26699C1.55597 5.04799 1.55597 6.31399 2.33697 7.09499L4.35498 9.11299C4.53098 9.28899 4.73397 9.41999 4.94897 9.51699", MD2 = "M8.482 13.054C8.579 13.268 8.709 13.471 8.886 13.648L10.904 15.666C11.685 16.447 12.951 16.447 13.732 15.666L15.664 13.734C16.445 12.953 16.445 11.687 15.664 10.906L13.646 8.888C13.47 8.712 13.267 8.581 13.052 8.484", TDD = "M11.751 11.75L10.769 10.768", TDD2 = "L9.4 9.4";
const NENT = "M2.587 4.51769L4.51901 2.58589C5.30001 1.80479 6.56598 1.80479 7.34698 2.58589L11.4385 6.67643L6.67756 11.4367L2.587 7.34609C1.806 6.56499 1.806 5.29869 2.587 4.51769Z", NEND = "M6.62 11.3802L10.8221 15.5823C11.6031 16.3634 12.8695 16.3634 13.6505 15.5823L15.5823 13.6505C16.3634 12.8695 16.3634 11.6031 15.5823 10.8221L11.3802 6.62Z";
const C = V.xuong(9);
const xich = (c, b = c, mt = MT, md = MD, td = TD, td2 = TD2) => net("t", mt, c) + net("d", md, c) + net("yent", TT, b) + net("nett", TT + TT2, b, AN) + net("yend", td, c) + net(td === TDD ? "netdd" : "netd", td + td2, c, AN);
const di = (k, tre, ra) => { const t = C + tre, x = (v) => (k * v).toFixed(3); return `40G 0, 190G ${x(-0.25)}, ${t}L ${x(-0.25)}, ${t + 130}O ${x(ra)}, ${t + 155}L ${x(ra)}, ${660 + tre}G ${x(-0.1)}, ${780 + tre}G 0`; };
const t = { o, tx: di(-1, 4, 0.95), ty: di(-1, 4, 0.95) }, d = { o, tx: di(1, 14, 0.95), ty: di(1, 14, 0.95) };
// Khúc thanh nảy thêm vào trong mắt rồi mới theo về.
const nay = (k, tre) => `${C + tre}L 0, ${C + tre + 95}O ${k * 0.55}, ${C + tre + 230}G ${k * 0.1}, ${C + tre + 325}L ${k * 0.1}, ${C + tre + 435}G 0`;
const bt = { o, up: "t", tx: nay(-1, 25), ty: nay(-1, 25) }, bd = { o, up: "d", tx: nay(1, 35), ty: nay(1, 35) };
const MEP = `${C + 4}L 0, ${C + 130}O -1.35, ${C + 165}L -1.35, ${C + 280}G 0`;
export default {
  y: "Vạch rút về góc cho hai mắt xích sát lại với nhau, rồi chém ngang đứt dây đang căng, hai mắt giật thẳng ra hai góc, khúc thanh nảy vào trong, rồi về chỗ",
  spec: spec(DUR, {
    vach: V.vach, t, d, yent: { ...bt, op: V.op.yen }, yend: { ...bd, op: V.op.yen },
    nett: { ...V.noi(o, "t", an(TT, TT2), 9.6), tx: bt.tx, ty: bt.ty }, netd: { ...V.noi(o, "d", an(TD, TD2), 10.2, { thu: 30 }), tx: bd.tx, ty: bd.ty },
    netdd: { ...V.noi(o, "d", an(TDD, TDD2), 10.2, { thu: 30 }), tx: bd.tx, ty: bd.ty },
    // Mép nền thu lên ngang hai đầu mắt trên lúc dây đứt rời khỏi vạch, về lại dưới vạch trước khi mắt chạm vạch.
    mep: { o, up: "t", tx: MEP, ty: MEP }, khe: V.khe(o, "d"),
  }, { tron: true }),
  ve: {
    outline: xich(1) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, khoet(den("mep", "M-4 22.1L22.1 -4H40V40H-4z"), mang("t", NENT, 2), "t"), khoet(dai("khe", -0.6, 2.25), mang("d", NEND, 2))) + xich(1) + net("vach", VACH),
    fill: xich(1, 2) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, xich(2, 2, MT2, MD2, TDD, TDD2)) + net("vach", VACH),
  },
};
