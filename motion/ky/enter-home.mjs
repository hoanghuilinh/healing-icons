import { spec, net, khoet, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import nha from "./house.mjs";
// Nhà lấy của house (mái "mai", tường "cot" co quanh nền, nền "nen"); riêng vách trái có cửa: hai đầu hở là hai nét mọc dài ra (khép) hay rút lại (há).
const T = { chop: [13, 14.3333], canh: [[9.6667, 11], [9.6667, 17.6667]], duoi: [3.6667, 14.3333] }, TF = { ...T, duoi: [2.6667, 14.3333] }, TH = { ...T, duoi: [-3, 14.3333] };
const TREN = "M3.6667 8.9947V20v2h2h-4", DT = 19.0053, DUOI = "M12 21.6667H6.3333C4.86 21.6667 3.6667 20.4733 3.6667 19V9v-2h2h-4", CAO = 9.672, GOC = 4.19 + 5.6667, DD = GOC + 10 + 8;
/** mai: mái hạ xuống bao nhiêu; ngang: dời cả nhà; tren, duoi: y của hai đầu cửa (nghỉ 10,3333 và 18,3333, gặp nhau ở 14,3333); kin: vệt hở sau đuôi tên khép lại ở bản tô (0 đến 1); ten: mốc mũi tên. */
export const veNha = (dur, { mai, ngang, tren, duoi, kin }, ten) => {
  const M = doc("tx", mai, dur), N = doc("tx", ngang, dur), A = doc("tx", `0L 10.3333, ${tren}`, dur), B = doc("tx", `0L 18.3333, ${duoi}`, dur), Q = doc("tx", kin, dur), D = doc("tx", ten.duoi, dur), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2];
  const K = (g, o = "12 12") => khung(dur, o, undefined, g, DOI), doi = (k) => Object.fromEntries(Object.entries(k).map(([n, v]) => [n, { ...v, op: op.dong }]));
  const to = tenKeo(dur, TF, ten), ho = tenKeo(dur, TH, { ...ten, duoi: ghi((t) => Q(t) * (D(t) + 6.6667), dur) });
  return spec(dur, nhe({
    yen: { o: "12 12", op: op.yen }, mai: K((t) => ({ tx: N(t), ty: M(t) })), cot: K((t) => ({ tx: N(t), sy: 1 - M(t) / CAO }), "12 18.6667"), nen: K((t) => ({ tx: N(t) })),
    ...doi({ vt: K((t) => ({ tx: N(t), ty: M(t), d: (1 - (A(t) - 8.9947 - M(t)) / DT) / 1.01 })), vd: K((t) => ({ tx: N(t), d: (1 - (GOC + 19 - B(t)) / DD) / 1.01 })) }),
    ...tenKeo(dur, T, ten), canf: to.can, canyf: to.cany, canh: ho.can, canyh: ho.cany,
  }), { tron: true });
};
const MAI = /<path data-part="mai"[^>]*stroke[^>]*>/.exec(nha.ve.outline)[0], doiTen = (h) => (p, d, a) => h({ can: "canf", cany: "canyf" }[p] ?? p, d, a);
export const veCuaNha = () => {
  const vien = MAI + net("cot", "M20.3333 8.9947V18.6667") + net("nen", "M12 21.6667H17.6667C19.14 21.6667 20.3333 20.4733 20.3333 19V18") + net("yen", "M3.6667 8.9947V10.3333M3.6667 18.3333V19C3.6667 20.4733 4.86 21.6667 6.3333 21.6667H12.5") + net("vt", TREN, 1, AN) + net("vd", DUOI, 1, AN);
  const ho = veTen(TH, 1, (p, d, a = "") => netDen({ can: "canh", cany: "canyh" }[p] ?? p, d, 6, a));
  return {
    outline: vien + veTen(T, 2),
    "outline-duo": nha.ve["outline-duo"].match(/^<g.*?<\/g>/)[0] + vien + veTen(T, 1),
    fill: khoet(ho, nha.ve.fill, "f") + veTen(TF, 1, doiTen((p, d, a) => net(p, d, 2, a))),
    "fill-duo": nha.ve["fill-duo"] + veTen(TF, 1, doiTen((p, d, a) => net(p, d, 1, a))),
  };
};
export default {
  y: "Mũi tên khép cánh lùi ra ngưỡng, vách nhà há cửa rộng, mũi tên chạy tót vào tận trong nhà, cửa khép kín sau lưng, mái nhà nhún xuống mừng rồi rướn lên, cửa hé ra cho đuôi mũi tên về chỗ",
  spec: veNha(960, {
    mai: "175S -.35, 345L -.35, 440O 2.1, 470L 2.1, 595S -1, 740G .35, 860G 0", ngang: "175S 1.1, 335L 1.1, 410O 1.7, 590G -.2, 750G 0",
    tren: "130S 9.1, 330L 9.1, 405G 14.3333, 530L 14.3333, 620S 9.8, 800G 10.3333", duoi: "130S 19.5, 330L 19.5, 405G 14.3333, 530L 14.3333, 620S 18.9, 800G 18.3333", kin: "330L 0, 405G 1, 535L 1, 590S 0",
  }, {
    mui: "175S -5.8, 210L -5.8, 345F 3.2, 420O 4.3, 500L 4.3, 680G -.5, 830G 0", duoi: "175S -.8, 210L -.8, 360F 4.6, 430O 5.6, 530L 5.6, 690G -.4, 840G 0", cup: "90S 15, 312L 15, 385O -5, 470L -5, 640G 0",
  }),
  ve: veCuaNha(),
};
