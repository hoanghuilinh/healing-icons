import { spec, track, net, den } from "./_dung.mjs";
import { tai, netDen } from "./file.mjs";
import { giay } from "./map-check.mjs";
import { tungCanh, tatNep, veHoYen } from "./map-refresh.mjs";
export const PHAI = 12.5777, DAY = 14.1665;
const X1 = "M17.6667 16.3333L23 21.6667", X2 = "M23 16.3333L17.6667 21.6667", KHE = (w) => netDen("x1", X1, w) + netDen("x2", X2, w);
/** Tờ giấy lắc đầu: hai nếp gấp trượt ngang qua lại, hai mép ngoài đi ít hơn, cả tờ vặn nghiêng theo. moc: dãy mốc, 1 là hết cỡ về bên phải. */
export const lacDau = (dur, moc, { ngang, phan, goc, quanh = "12 12", ...them }) => {
  const M = track("tx", moc, dur);
  return { ...tatNep(giay(dur, { ...tungCanh(dur, (i, t) => phan[i] * tai(M, t - [36, 22, 8, 0][i])), keo: [ngang, 0], phai: PHAI, day: DAY, ...them }), dur), giay: { o: quanh, r: moc.split(",").map((m) => { const [a, v] = m.trim().split(" "); return `${a} ${(v * goc).toFixed(3)}`; }).join(", ") } };
};
// Nền Outline Duo có một mũi nhỏ chen giữa hai nét chéo (20,33 14,76): mép rút theo đầu nét phải vát dốc hơn mặc định, không thì cắt mất mũi đó.
const vat = (ve) => ({ ...ve, "outline-duo": ve["outline-duo"].replaceAll("H21.2L18 16.1277", "H21.2L19.4 16.4") });
const DUR = 900, A = 270, B = 440;
export default {
  y: "Nét chéo thứ nhất nhấc lên rồi chém xuống hất các nếp gấp sang phải, nét thứ hai chém ngược hất cả sang trái, tờ bản đồ vặn chéo qua lại như lắc đầu từ chối rồi yên",
  spec: spec(DUR, {
    ...lacDau(DUR, `${A}L 0, ${A + 85}O .85, ${B}G .55, ${B + 95}O -1, ${B + 215}G .35, ${B + 330}G 0`, { ngang: 2.6, phan: [0.12, 1, 1, 0.25], goc: 4.6 }),
    // Dấu sát mép phải: lúc động giữ lùi vào 0,2.
    x1: { o: "20.3333 19", d: `140G .4, 180L .4, ${A}F 0`, tx: `140G -4, 180L -4, ${A}F -.2, 335O -.6667, 440G -.2, ${DUR - 1.4}L -.2, ${DUR - 0.7}L 0`, ty: `140G -4, 180L -4, ${A}F 0, 335O .3, 440G 0` },
    x2: { o: "20.3333 19", d: `${A - 20}L 0, ${A + 70}O .86, ${A + 90}L .86, ${B}F 0`, tx: `2L -.2, ${B}L -.2, ${B + 80}O -1, ${B + 215}G -.2, ${DUR - 1.4}L -.2, ${DUR - 0.7}L 0`, ty: `${B}L 0, ${B + 80}O .6667, ${B + 215}G 0` },
  }, { tron: true }),
  ve: vat(veHoYen({
    phai: PHAI, day: DAY, nep: 14.1, vat: [], ho: KHE(4.8) + den("bj", "M15.12 40V20.2L16.2 19.05V17H30V40Z"), hoT: KHE(5.2),
    khuyet: "M30 13.4948H21.6667L20.3333 14.7573L19.788 14.212C18.6164 13.0404 16.7169 13.0404 15.5453 14.212C14.3737 15.3836 14.3737 17.2831 15.5453 18.4547L16.0907 19C15.7303 19.4031 15.4413 19.7053 15.0921 20.1252L8.6987 17.8V30H30Z",
    khuyetT: "M30 13.3653H22.6667C21.9934 13.44 21.3654 13.7253 20.8787 14.212L20.3333 14.7573L19.788 14.212C19.2213 13.6453 18.468 13.3333 17.6667 13.3333C16.8653 13.3333 16.112 13.6453 15.5453 14.212C14.9786 14.7787 14.6666 15.532 14.6666 16.3333C14.6666 17.1346 14.9786 17.888 15.5453 18.4547L16.0906 19L15.5453 19.5453C15.1253 19.9653 14.8466 20.488 14.7293 21.0573V30H30Z",
  }, (c) => net("x1", X1, c) + net("x2", X2, c))),
};
