import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { VACH, chemXich, dai, an } from "./link-2-slash.mjs";
// Dây xích chéo, vạch chém vuông góc với dây: hai mắt đang kéo căng thì đứt, giật thẳng ra hai góc, khúc thanh còn lại nảy vào trong mắt.
const DUR = 840, V = chemXich(DUR, 0.67, 245, 365), o = "12 12";
const MT = "M12.692 6.596C12.5626 6.3107 12.3893 6.04 12.1533 5.804L9.7959 3.4467C8.7546 2.4053 7.0666 2.4053 6.0253 3.4467L3.4493 6.0227C2.408 7.064 2.408 8.752 3.4493 9.7933L5.8066 12.1507C6.0413 12.3853 6.312 12.56 6.5986 12.6893";
const MD = "M18.0035 11.6541L20.5547 14.2053C21.596 15.2467 21.596 16.9347 20.5547 17.976L17.9787 20.552C16.9373 21.5933 15.2493 21.5933 14.208 20.552L11.6568 18.0008", TT = "M8.3346 8.3333L12.0013 12", TT2 = "L13.4667 13.4667", TD = "M15.668 15.6667L14.8295 14.8281", TD2 = "L12.5333 12.5333";
// Bản Fill Duo gốc vẽ hai mắt rộng hơn 0,25 và khúc thanh dưới dài hơn.
const MT2 = "M12.692 6.596C12.5626 6.3107 12.3893 6.04 12.1533 5.804L9.4626 3.1133C8.4213 2.072 6.7333 2.072 5.692 3.1133L3.116 5.6893C2.0746 6.7307 2.0746 8.4187 3.116 9.46L5.8066 12.1507C6.0413 12.3853 6.312 12.56 6.5986 12.6893", MD2 = "M11.3093 17.4053C11.4387 17.6907 11.612 17.9613 11.848 18.1973L14.5387 20.888C15.58 21.9293 17.268 21.9293 18.3093 20.888L20.8853 18.312C21.9267 17.2707 21.9267 15.5827 20.8853 14.5413L18.1947 11.8507C17.96 11.616 17.6893 11.4413 17.4027 11.312", TDD = "M15.668 15.6667L14.3587 14.3573", TDD2 = "L12.5333 12.5333";
const NENT = "M3.4493 6.0236L6.0253 3.4479C7.0667 2.4064 8.7546 2.4064 9.796 3.4479L15.2513 8.9019L8.9034 15.2489L3.4493 9.7948C2.408 8.7533 2.408 7.0649 3.4493 6.0236Z", NEND = "M8.8267 15.1736L14.4295 20.7764C15.4708 21.8179 17.1593 21.8179 18.2007 20.7764L20.7764 18.2007C21.8179 17.1593 21.8179 15.4708 20.7764 14.4295L15.1736 8.8267Z";
const C = V.xuong(9);
const xich = (c, b = c, mt = MT, md = MD, td = TD, td2 = TD2) => net("t", mt, c) + net("d", md, c) + net("yent", TT, b) + net("nett", TT + TT2, b, AN) + net("yend", td, c) + net(td === TDD ? "netdd" : "netd", td + td2, c, AN);
const di = (k, tre, ra) => { const t = C + tre, x = (v) => (k * v).toFixed(3); return `40G 0, 190G ${x(-0.25)}, ${t}L ${x(-0.25)}, ${t + 130}O ${x(ra)}, ${t + 155}L ${x(ra)}, ${660 + tre}G ${x(-0.1)}, ${780 + tre}G 0`; };
const t = { o, tx: di(-1.3333, 4, 0.95), ty: di(-1.3333, 4, 0.95) }, d = { o, tx: di(1.3333, 14, 0.95), ty: di(1.3333, 14, 0.95) };
// Khúc thanh nảy thêm vào trong mắt rồi mới theo về.
const nay = (k, tre) => `${C + tre}L 0, ${C + tre + 95}O ${k * 0.7333}, ${C + tre + 230}G ${k * 0.1333}, ${C + tre + 325}L ${k * 0.1333}, ${C + tre + 435}G 0`;
const bt = { o, up: "t", tx: nay(-1, 25), ty: nay(-1, 25) }, bd = { o, up: "d", tx: nay(1, 35), ty: nay(1, 35) };
const MEP = `${C + 4}L 0, ${C + 130}O -1.8, ${C + 165}L -1.8, ${C + 280}G 0`;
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
    "outline-duo": mo(0.3, khoet(den("mep", "M-5.3333 29.4667L29.4667 -5.3333H53.3333V53.3333H-5.3333z"), mang("t", NENT, 2), "t"), khoet(dai("khe", -0.8, 3), mang("d", NEND, 2))) + xich(1) + net("vach", VACH),
    fill: xich(1, 2) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, xich(2, 2, MT2, MD2, TDD, TDD2)) + net("vach", VACH),
  },
};
