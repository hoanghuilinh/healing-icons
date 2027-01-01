import { spec, net, khoet, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe, veKhuc } from "./download-2.mjs";
import nha from "./house.mjs";
// Nhà lấy của house (mái "mai", tường "cot" co quanh nền, nền "nen"); riêng vách trái có cửa: hai đầu hở là hai nét mọc dài ra (khép) hay rút lại (há).
const T = { chop: [13, 14.3333], canh: [[9.6667, 11], [9.6667, 17.6667]], duoi: [3.6667, 14.3333] }, TF = { ...T, duoi: [2.6667, 14.3333] }, TH = { ...T, duoi: [-3, 14.3333] };
const C = 0.06, TREN = `M3.6667 ${8.9947 - C}V20v2h2h-4`, DT = 19.0053 + C, DUOI = "M12.06 21.6667H6.3333C4.86 21.6667 3.6667 20.4733 3.6667 19V9v-2h2h-4", CAO = 9.672, GOC = 4.19 + 5.6667, DD = GOC + 10 + 8 + C;
/** mai: mái hạ xuống bao nhiêu; ngang: dời cả nhà; tren, duoi: y của hai đầu cửa (nghỉ 10,3333 và 18,3333, gặp nhau ở 14,3333); kin: vệt hở sau đuôi tên khép lại ở bản tô (0 đến 1); ten: mốc mũi tên. */
export const veNha = (dur, { mai, ngang, tren, duoi, kin }, ten) => {
  const M = doc("tx", mai, dur), N = doc("tx", ngang, dur), A = doc("tx", `0L 10.3333, ${tren}`, dur), B = doc("tx", `0L 18.3333, ${duoi}`, dur), Q = doc("tx", kin, dur), D = doc("tx", ten.duoi, dur), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2];
  const K = (g, o = "12 12") => khung(dur, o, undefined, g, DOI), doi = (k) => Object.fromEntries(Object.entries(k).map(([n, v]) => [n, { ...v, op: op.dong }]));
  const kinN = (t) => (B(t) - A(t) < 0.02 ? 1 : 0), hoDong = khung(dur, "12 12", undefined, (t) => ({ op: t < 1 || t > dur - 2.5 || kinN(t) ? 0 : 1 }), DOI).op; // cửa khép kín thì bỏ hai đầu tròn cho vách liền một nét
  const to = tenKeo(dur, TF, ten), ho = tenKeo(dur, TH, { ...ten, duoi: ghi((t) => Q(t) * (D(t) + 6.6667), dur) });
  return spec(dur, nhe({
    yen: { o: "12 12", op: op.yen }, ...doi({ mi: K((t) => ({ tx: N(t), ty: M(t) })), ct: K((t) => ({ tx: N(t), sy: 1 - M(t) / CAO }), "12 18.6667"), nn: K((t) => ({ tx: N(t) })) }),
    ut: { ...K((t) => ({ tx: N(t) + 3.6667 - 12, ty: A(t) - 12, r: -90 })), op: hoDong }, ud: { ...K((t) => { const g = Math.max(0, B(t) - 19) / BO; return { tx: N(t) + 6.3333 - BO * Math.cos(g) - 12, ty: Math.min(19, B(t)) + BO * Math.sin(g) - 12, r: 90 - (g * 180) / Math.PI }; }), op: hoDong },
    mai: K((t) => ({ tx: N(t), ty: M(t) })), cot: K((t) => ({ tx: N(t), sy: 1 - M(t) / CAO }), "12 18.6667"), nen: K((t) => ({ tx: N(t) })),
    ...doi({ vt: K((t) => ({ tx: N(t), ty: M(t), d: (1 - (A(t) + C * (1 + kinN(t)) - 8.9947 - M(t)) / DT) / 1.01 })), vd: K((t) => ({ tx: N(t), d: (1 - (GOC + 19 - B(t) + C * (1 + kinN(t))) / DD) / 1.01 })) }),
    ...tenKeo(dur, T, ten), canf: to.can, canyf: to.cany, canh: ho.can, canyh: ho.cany,
  }), { tron: true });
};
const BO = 2.6667, MAI = / d="([^"]+)"/.exec(/<path data-part="mai"[^>]*>/.exec(nha.ve.outline)[0])[1], doiTen = (h) => (p, d, a) => h({ can: "canf", cany: "canyf" }[p] ?? p, d, a);
export const veCuaNha = () => {
  // Lúc nghỉ là một nét liền như hình gốc; lúc động là các khúc cắt vuông, hai đầu cửa có nửa đĩa tròn riêng.
  const { khuc_, dia } = veKhuc((p, d, a) => net(p, d, 1, a)), vien = net("yen", `M3.6667 10.3333V${MAI.slice(8)}V19C20.3333 20.4733 19.14 21.6667 17.6667 21.6667H6.3333C4.86 21.6667 3.6667 20.4733 3.6667 19V18.3333`) + khuc_("mi", MAI, false) + khuc_("ct", "M20.3333 8.9347V18.7267") + khuc_("nn", "M12 21.6667H17.6667C19.14 21.6667 20.3333 20.4733 20.3333 19V18.6067", false) + khuc_("vt", TREN) + khuc_("vd", DUOI) + dia("ut") + dia("ud");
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
    tren: "130S 8.75, 330L 8.75, 405G 14.3333, 530L 14.3333, 620S 9.8, 800G 10.3333", duoi: "130S 19.8, 330L 19.8, 405G 14.3333, 530L 14.3333, 620S 18.9, 800G 18.3333", kin: "330L 0, 405G 1, 535L 1, 590S 0",
  }, {
    mui: "175S -4.8, 210L -4.8, 345F 3.2, 420O 4.3, 500L 4.3, 680G -.5, 830G 0", duoi: "175S -.8, 210L -.8, 360F 4.6, 430O 5.6, 530L 5.6, 690G -.4, 840G 0", cup: "90S 10, 320L 10, 385O -5, 470L -5, 640G 0",
  }),
  ve: veCuaNha(),
};
