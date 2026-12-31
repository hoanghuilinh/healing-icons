import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
const VACH = "M21.3333 2.6667L2.6667 21.3333", THANH = "M3.6667 6.3333H17.6667", QUAI = "M9 6.3333V3.6667C9 2.9333 9.5973 2.3333 10.3333 2.3333H13.6667C14.4027 2.3333 15 2.9333 15 3.6667V6.3333", PHAI = "M18.2047 11.4517L17.8 19.1333C17.7253 20.5601 16.5547 21.6667 15.1373 21.6667H8.8639C8.599 21.6667 8.3427 21.6281 8.1007 21.556";
// Ba đoạn bị vạch cắt đứt: đầu phải của nắp, mép trên thành phải, góc đáy trái. Chỉ liền lại lúc vạch rút đi, và đứt lần lượt khi lưỡi chém đi qua.
const N1 = "M16.6667 6.3333H20.3333", N3 = "M8.1007 21.556C7.0647 21.2473 6.2616 20.2841 6.2013 19.1333L6.1347 17.8653";
const THUNG = "M18.14 6.3333L17.4653 19.1333C17.3907 20.5601 16.22 21.6667 14.8027 21.6667H9.1961C7.7774 21.6667 6.6081 20.56 6.5334 19.1333L5.8587 6.3333Z", THUNGT = "M4.5436 6.6667L5.2033 19.1856C5.3049 21.1375 6.9129 22.6667 8.8648 22.6667H15.1368C17.0887 22.6667 18.6967 21.1373 18.7983 19.1861L19.4581 6.6667Z";
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="3" d="M22.394 3.7273L3.7273 22.394"/>', VAT = den("vat", "M17.5016 10.7357L17.9033 10.819L20 11.2V6.6667H19.4667L17.3333 10.1333z");
// Vết xẻ của riêng thùng: đi theo thùng lúc lún, nên nửa dưới giữ nguyên dáng nhọn chứ không lòi mảnh vụn trên khe.
const VET = '<path data-part="vet" fill="none" stroke="#000" stroke-width="2.4267" d="M22.474 3.8073L3.8073 22.474"/>';
const LIEN = (tren) => `M${tren ? "18.4743 6.3333" : "18.2636 10.3333"}L17.8 19.1333C17.7253 20.5601 16.5547 21.6667 15.1373 21.6667H8.864C7.4453 21.6667 6.276 20.56 6.2013 19.1333L${tren ? "5.527 6.3333" : "5.7378 10.3333"}`;
const DUR = 840, A = 345, B = 465, C = 485, QUA = 408;
const VR = `20L 0, 195G .94, ${A}L .94, ${B}F 0`, doc = (k) => `20L 0, 195G ${0.75 * k}, 290O ${0.95 * k}, ${A}L ${0.95 * k}, ${B}F ${-0.2 * k}, 525O ${-0.6 * k}, 680G 0`;
// Lúc liền hẳn thì đổi sang một nét liền (lien, lidf), để chỗ nối không gồ lên.
const L1 = 206, L2 = QUA - 26, KIN = `0L 0, ${L1}L 0, ${L1 + 1}L 1, ${L2}L 1, ${L2 + 1}L 0`, HO = `0L 1, ${L1}L 1, ${L1 + 1}L 0, ${L2}L 0, ${L2 + 1}L 1`;
const SY = `165L 1, 315O .9, ${B - 60}L .9, ${C + 50}O .82, 660G 1.02, 790G 1`, SX = `165L 1, 315O 1.02, ${B - 60}L 1.02, ${C + 50}O 1.05, 660G .995, 790G 1`, XR = track("sx", SX, DUR), TR = track("sy", SY, DUR), GR = track("r", `165L 0, 325O 15, 375G 14.6, ${C}F 0, 570O 1.6, 690G 0`, DUR);
// Nắp ngồi trên miệng thùng: miệng ở y 4,75, thùng nén quanh y 17, nên nắp hạ 12,25 x phần nén.
const nap = (f) => khung(DUR, "20.3333 6.3333", undefined, (t) => { const ty = 16.3333 * (1 - tai(TR, t)), r = tai(GR, t); return { ty, r, ...f?.(t, ty, (r * Math.PI) / 180) }; }, [QUA - 1, QUA]);
// Vạch đã chém qua thì đầu nét nắp và đầu nét thành trái dừng đúng dưới vạch, không thò sang bên kia.
const cat = (t, ty, a) => ({ d: t < QUA ? 0 : Math.max(0, (17.6667 - 20.3333 + (2.6667 + ty) / (Math.cos(a) + Math.sin(a))) / 14) });
export default {
  y: "Vạch rút về góc cho thùng rác liền lại, nắp kịp bật hé lên, rồi vạch chém phập xuống đập nắp sập lại và xẻ đôi thùng, thùng lún theo nhát chém",
  spec: spec(DUR, {
    vach: { o: "12 12", d: VR, tx: doc(1.3333), ty: doc(-1.3333) },
    can: { o: "12 22.6667", sy: SY, sx: SX }, manh: { o: "12 22.6667", up: "can", op: HO }, lien: { o: "12 22.6667", up: "can", op: KIN }, vet: { o: "12 22.6667", up: "can", d: VR },
    trai: { ...khung(DUR, "12 22.6667", undefined, (t) => { const sy = tai(TR, t); return { sy, sx: tai(XR, t), d: t < B - 10 ? 0 : Math.max(0, (4.8 * (1 - sy)) / 7.5333) }; }), op: HO },
    quai: nap(), lid: { ...nap(cat), op: HO }, lidf: { ...nap(), op: KIN },
    n1: { ...nap(), d: `0L 1, 118L 1, 170O 0, ${QUA - 22}L 0, ${QUA + 4}L 1`, op: `0L 0, 117L 0, 118L 1, ${L1}L 1, ${L1 + 1}L 0, ${L2}L 0, ${L2 + 1}L 1, ${QUA + 4}L 1, ${QUA + 5}L 0` },
    n2: { o: "12 22.6667", up: "can", d: `0L 1, 124L 1, 178O 0, ${QUA}L 0, ${QUA + 18}L 1`, op: `0L 0, 123L 0, 124L 1, ${L1}L 1, ${L1 + 1}L 0, ${L2}L 0, ${L2 + 1}L 1, ${QUA + 18}L 1, ${QUA + 19}L 0` },
    n3: { o: "12 22.6667", up: "can", d: `0L 1, 60L 1, 125O 0, ${B - 16}L 0, ${B}L 1`, op: `0L 0, 59L 0, 60L 1, ${L1}L 1, ${L1 + 1}L 0, ${L2}L 0, ${L2 + 1}L 1, ${B}L 1, ${B + 1}L 0` },
    vat: { o: "12 22.6667", up: "can", op: `0L 1, 139L 1, 140L 0, ${QUA + 8}L 0, ${QUA + 9}L 1` },
  }, { tron: true }),
  ve: (() => {
    const napN = (c) => net("lid", THANH, c) + net("n1", N1, c, AN) + net("lidf", "M3.6667 6.3333H20.3333", c, AN) + net("quai", QUAI, c);
    const thung = (tren) => net("trai", `M${tren ? "5.527 6.3333" : "5.7378 10.3333"}L6.1346 17.8653`) + net("manh", PHAI) + net("n2", `M18.2047 11.4517L${tren ? "18.4743 6.3333" : "18.264 10.3333"}`, 1, AN) + net("n3", N3, 1, AN) + net("lien", LIEN(tren), 1, AN);
    return {
      outline: thung(false) + napN(2) + net("vach", VACH, 2),
      "outline-duo": khoet(KHE + VET + VAT, mang("can", THUNG, 2, 'opacity=".3"')) + thung(true) + napN(1) + net("vach", VACH),
      fill: khoet(KHE + VET, mang("can", THUNGT)) + napN(1) + net("vach", VACH, 2),
      "fill-duo": khoet(KHE + VET, mang("can", THUNGT, 2, 'opacity=".4"')) + napN(1) + net("vach", VACH),
    };
  })(),
};
