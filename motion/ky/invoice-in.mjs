import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
// ===== Dùng chung: mũi tên đuôi cong trườn dọc theo chính đường cong của nó =====
// Thân tên gồm đoạn thẳng ("than", từ chỗ nối J tới đầu) và nửa vòng tròn ("duoi", từ J tới đuôi). Đầu tiến bao nhiêu thì đuôi rút theo cung bấy nhiêu, như con rắn trườn, không khúc nào trượt ngang.
const s = (n) => +n.toFixed(3), C = [16.8879, 17.8879], B = 3.7716, J = [14.2212, 20.5546], D = [10, 16.3333], DU = 9, GOC = 300, CUNG = Math.PI * B, CA = (GOC * Math.PI * B) / 180, TH = Math.hypot(J[0] - D[0], J[1] - D[1]), H = Math.SQRT1_2;
const VONG = `M${J.join(" ")}` + Array.from({ length: GOC / 10 }, (_, i) => { const a = ((135 - (i + 1) * 10) * Math.PI) / 180; return `A${B} ${B} 0 0 0 ${s(C[0] + B * Math.cos(a))} ${s(C[1] + B * Math.sin(a))}`; }).join("");
/** moc: mui, duoi (quãng đầu và đuôi đi tới, âm là lùi), cup (hai cánh gập về thân, độ). */
export const truon = (dur, moc) => {
  const [mui, duoi, cup] = ["mui", "duoi", "cup"].map((k) => (moc[k] ? doc("tx", moc[k], dur) : () => 0)), op = yenDong(dur), o = D.join(" "), them = [1, 2, dur - 3, dur - 2], dai = (con, l) => (1 - con / l) / 1.01;
  const canh = (h) => khung(dur, o, undefined, (t) => ({ tx: -H * mui(t), ty: -H * mui(t), r: h * cup(t) }));
  return { ca: canh(-1), cb: canh(1), cong: { o, op: op.yen }, than: { ...khung(dur, o, undefined, (t) => ({ d: dai(TH + mui(t), TH + DU) }), them), op: op.dong }, duoi: { ...khung(dur, o, undefined, (t) => ({ d: dai(CUNG - duoi(t), CA) }), them), op: op.dong } };
};
/** ve(part, d, them): cách vẽ một nét. */
export const veTruon = (ve) => ve("ca", "M10 16.3333V21.6667") + ve("cb", "M10 16.3333H15.3333") + ve("cong", "M10 16.3333L14.2212 20.5546c1.4728 1.4728 3.8605 1.4728 5.3333 0s1.4728-3.8605 0-5.3333") + ve("than", `M${J.join(" ")}L${s(D[0] - DU * H)} ${s(D[1] - DU * H)}`, AN) + ve("duoi", VONG, AN);
// ===== invoice-in =====
const VIEN = "M19.6667 11.2321V5c0-1.4733-1.1933-2.6667-2.6667-2.6667h-10c-1.4733 0-2.6667 1.1933-2.6667 2.6667v16.6667l1.6667-.9723";
const NEN = "M7 16.3333c0-1.6543 1.3464-3 3-3h5.3333c.582 0 1.1251.1667 1.586.4544.1341-.2468.306-.4792.5143-.6875.5664-.5671 1.3203-.8789 2.1211-.8789.038 0 .0743.0095.112.0111V5c0-1.4733-1.1933-2.6667-2.6667-2.6667h-10c-1.4733 0-2.6667 1.1933-2.6667 2.6667v16.6667l2.6667-1.5556v-3.7777Z";
const KHOI = "M7 16.3333c0-1.6543 1.3464-3 3-3h5.3333c.582 0 1.1251.1667 1.586.4544.1341-.2468.306-.4792.5143-.6875.5664-.5671 1.3203-.8789 2.1211-.8789.3873 0 .7625.0761 1.112.2159V5c0-2.0221-1.6445-3.6667-3.6667-3.6667h-10c-2.0221 0-3.6667 1.6445-3.6667 3.6667v16.6667c0 .3581.1915.6888.5013.8672.3125.1791.6927.1771 1.0027-.0032l2.1628-1.2613v-4.9359Z";
const chu = (ve, len = 0) => [0, 4].map((y, i) => ve(`d${i}${len ? "t" : ""}`, `M8.3333 ${s(7 - len + y)}h3.3333`) + ve(`n${i}${len ? "t" : ""}`, `M15 ${s(7 - len + y)}h.6667`)).join("");
// Khoảng hở quanh mũi tên đi theo tên, nên tên ăn sâu vào tờ giấy tới đâu thì mép giấy lùi tới đó.
const ho = veTruon((p, d, a) => netDen(p, d, 5.9, a)), LEN = 0.6667;
/** giay: mốc của tờ giấy; in_: [lúc dòng trên bắt đầu in, lúc dòng dưới bắt đầu in]; can: mực rút tới đâu (0 tới 1); hich: dòng dài in xong đẩy dòng ngắn; day: các dòng bị đầu tên dồn lên (dayT: ở hai bản tô dồn nhiều hơn, vì vùng khoét quanh tên rộng hơn nét). */
export const nuotVao = (dur, ten, giay, { rut, in_, can, dai, hich, day, dayT }) => {
  const o = "12 12", dong = (t, i, day) => ({ o, up: "giay", ty: day, d: `${rut[0] + i * 25}S 0, ${rut[1] + i * 25}S ${can}, ${t}L ${can}, ${t + dai}O 0` }), ngan = (t, day) => ({ o, up: "giay", ty: day, tx: `${t + dai * 0.42}L 0, ${t + dai * 0.95}O ${hich}, ${t + dai * 2}S 0` });
  return spec(dur, { giay: { o, ...giay }, d0: dong(in_[0], 0, day), d1: dong(in_[1], 1, day), n0: ngan(in_[0], day), n1: ngan(in_[1], day), d0t: dong(in_[0], 0, dayT), d1t: dong(in_[1], 1, dayT), n0t: ngan(in_[0], dayT), n1t: ngan(in_[1], dayT), ...nhe(truon(dur, ten)) }, { tron: true });
};
export default {
  y: "Mũi tên cuộn đuôi lùi lại, mực trên hoá đơn rút về đầu dòng, rồi tên trườn vọt dọc theo đường cong lao sâu vào tờ giấy làm tờ giấy bị thúc ngả đi, các dòng chữ dồn lên né mũi rồi in ra lần lượt, hích dấu chấm cuối dòng, tờ giấy ngả về đẩy tên ra chỗ cũ",
  spec: nuotVao(940, {
    mui: "185S -1.5, 215L -1.5, 335F 3.1, 405O 4.2, 560L 4.2, 740S -.4, 870G 0", duoi: "185S -.5, 215L -.5, 355F 2.8, 420O 4.4, 560L 4.4, 740S -.4, 870G 0", cup: "215L 0, 320S 20, 560L 20, 720S -3, 850G 0",
  }, { tx: "185S .5, 322L .5, 420O -2.1, 560L -2.1, 740S .5, 870G 0", ty: "185S .2, 322L .2, 420O -.5, 560L -.5, 740S .2, 870G 0", r: "185S 1.5, 322L 1.5, 420O -5, 560L -5, 740S 1.5, 870G 0" },
  { rut: [20, 185], in_: [345, 455], can: 0.55, dai: 150, hich: 1, day: "322L 0, 405O -.5, 570L -.5, 740S .1, 870G 0", dayT: "305L 0, 385O -1.8, 570L -1.8, 740S .2, 870G 0" }),
  ve: {
    outline: net("giay", VIEN) + chu((p, d) => net(p, d)) + veTruon((p, d, a) => net(p, d, 2, a)),
    "outline-duo": khoet(ho, mang("giay", NEN, 2, 'opacity=".3"'), "n") + net("giay", VIEN) + chu((p, d) => net(p, d)) + veTruon((p, d, a) => net(p, d, 1, a)),
    fill: khoet(ho + chu((p, d) => netDen(p, d), LEN), mang("giay", KHOI), "f") + veTruon((p, d, a) => net(p, d, 2, a)),
    "fill-duo": khoet(ho, mang("giay", KHOI, 2, 'opacity=".4"'), "d") + chu((p, d) => net(p, d), LEN) + veTruon((p, d, a) => net(p, d, 1, a)),
  },
};
