import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
const VACH = "M16 2L2 16", THANH = "M2.75 4.75H13.25", QUAI = "M6.75 4.75V2.75C6.75 2.2 7.198 1.75 7.75 1.75H10.25C10.802 1.75 11.25 2.2 11.25 2.75V4.75", PHAI = "M13.6535 8.58875L13.35 14.35C13.294 15.4201 12.416 16.25 11.353 16.25H6.64796C6.44926 16.25 6.25706 16.2211 6.07556 16.167";
// Ba đoạn bị vạch cắt đứt: đầu phải của nắp, mép trên thành phải, góc đáy trái. Chỉ liền lại lúc vạch rút đi, và đứt lần lượt khi lưỡi chém đi qua.
const N1 = "M12.5 4.75H15.25", N3 = "M6.07556 16.167C5.2985 15.9355 4.6962 15.2131 4.651 14.35L4.601 13.399";
const THUNG = "M13.605 4.75L13.099 14.35C13.043 15.4201 12.165 16.25 11.102 16.25H6.89704C5.83304 16.25 4.95604 15.42 4.90004 14.35L4.39404 4.75Z", THUNGT = "M3.40771 5L3.90251 14.3892C3.97871 15.8531 5.18471 17 6.64861 17H11.3526C12.8165 17 14.0225 15.853 14.0987 14.3896L14.5936 5Z";
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="2.25" d="M16.7955 2.7955L2.7955 16.7955"/>', VAT = den("vat", "M13.1262 8.05176L13.4275 8.11426L15 8.4V5H14.6L13 7.6z");
// Vết xẻ của riêng thùng: đi theo thùng lúc lún, nên nửa dưới giữ nguyên dáng nhọn chứ không lòi mảnh vụn trên khe.
const VET = '<path data-part="vet" fill="none" stroke="#000" stroke-width="1.82" d="M16.8555 2.8555L2.8555 16.8555"/>';
const LIEN = (tren) => `M${tren ? "13.8557 4.75" : "13.6977 7.75"}L13.35 14.35C13.294 15.4201 12.416 16.25 11.353 16.25H6.648C5.584 16.25 4.707 15.42 4.651 14.35L${tren ? "4.14526 4.75" : "4.30334 7.75"}`;
const DUR = 840, A = 345, B = 465, C = 485, QUA = 408;
const VR = `20L 0, 195G .94, ${A}L .94, ${B}F 0`, doc = (k) => `20L 0, 195G ${0.75 * k}, 290O ${0.95 * k}, ${A}L ${0.95 * k}, ${B}F ${-0.2 * k}, 525O ${-0.6 * k}, 680G 0`;
// Lúc liền hẳn thì đổi sang một nét liền (lien, lidf), để chỗ nối không gồ lên.
const L1 = 206, L2 = QUA - 26, KIN = `0L 0, ${L1}L 0, ${L1 + 1}L 1, ${L2}L 1, ${L2 + 1}L 0`, HO = `0L 1, ${L1}L 1, ${L1 + 1}L 0, ${L2}L 0, ${L2 + 1}L 1`;
const SY = `165L 1, 315O .9, ${B - 60}L .9, ${C + 50}O .82, 660G 1.02, 790G 1`, SX = `165L 1, 315O 1.02, ${B - 60}L 1.02, ${C + 50}O 1.05, 660G .995, 790G 1`, XR = track("sx", SX, DUR), TR = track("sy", SY, DUR), GR = track("r", `165L 0, 325O 15, 375G 14.6, ${C}F 0, 570O 1.6, 690G 0`, DUR);
// Nắp ngồi trên miệng thùng: miệng ở y 4,75, thùng nén quanh y 17, nên nắp hạ 12,25 x phần nén.
const nap = (f) => khung(DUR, "15.25 4.75", undefined, (t) => { const ty = 12.25 * (1 - tai(TR, t)), r = tai(GR, t); return { ty, r, ...f?.(t, ty, (r * Math.PI) / 180) }; }, [QUA - 1, QUA]);
// Vạch đã chém qua thì đầu nét nắp và đầu nét thành trái dừng đúng dưới vạch, không thò sang bên kia.
const cat = (t, ty, a) => ({ d: t < QUA ? 0 : Math.max(0, (13.25 - 15.25 + (2 + ty) / (Math.cos(a) + Math.sin(a))) / 10.5) });
export default {
  y: "Vạch rút về góc cho thùng rác liền lại, nắp kịp bật hé lên, rồi vạch chém phập xuống đập nắp sập lại và xẻ đôi thùng, thùng lún theo nhát chém",
  spec: spec(DUR, {
    vach: { o: "9 9", d: VR, tx: doc(1), ty: doc(-1) },
    can: { o: "9 17", sy: SY, sx: SX }, manh: { o: "9 17", up: "can", op: HO }, lien: { o: "9 17", up: "can", op: KIN }, vet: { o: "9 17", up: "can", d: VR },
    trai: { ...khung(DUR, "9 17", undefined, (t) => { const sy = tai(TR, t); return { sy, sx: tai(XR, t), d: t < B - 10 ? 0 : Math.max(0, (3.6 * (1 - sy)) / 5.65) }; }), op: HO },
    quai: nap(), lid: { ...nap(cat), op: HO }, lidf: { ...nap(), op: KIN },
    n1: { ...nap(), d: `0L 1, 118L 1, 170O 0, ${QUA - 22}L 0, ${QUA + 4}L 1`, op: `0L 0, 117L 0, 118L 1, ${L1}L 1, ${L1 + 1}L 0, ${L2}L 0, ${L2 + 1}L 1, ${QUA + 4}L 1, ${QUA + 5}L 0` },
    n2: { o: "9 17", up: "can", d: `0L 1, 124L 1, 178O 0, ${QUA}L 0, ${QUA + 18}L 1`, op: `0L 0, 123L 0, 124L 1, ${L1}L 1, ${L1 + 1}L 0, ${L2}L 0, ${L2 + 1}L 1, ${QUA + 18}L 1, ${QUA + 19}L 0` },
    n3: { o: "9 17", up: "can", d: `0L 1, 60L 1, 125O 0, ${B - 16}L 0, ${B}L 1`, op: `0L 0, 59L 0, 60L 1, ${L1}L 1, ${L1 + 1}L 0, ${L2}L 0, ${L2 + 1}L 1, ${B}L 1, ${B + 1}L 0` },
    vat: { o: "9 17", up: "can", op: `0L 1, 139L 1, 140L 0, ${QUA + 8}L 0, ${QUA + 9}L 1` },
  }, { tron: true }),
  ve: (() => {
    const napN = (c) => net("lid", THANH, c) + net("n1", N1, c, AN) + net("lidf", "M2.75 4.75H15.25", c, AN) + net("quai", QUAI, c);
    const thung = (tren) => net("trai", `M${tren ? "4.14526 4.75" : "4.30334 7.75"}L4.60094 13.399`) + net("manh", PHAI) + net("n2", `M13.6535 8.58875L${tren ? "13.8557 4.75" : "13.698 7.75"}`, 1, AN) + net("n3", N3, 1, AN) + net("lien", LIEN(tren), 1, AN);
    return {
      outline: thung(false) + napN(2) + net("vach", VACH, 2),
      "outline-duo": khoet(KHE + VET + VAT, mang("can", THUNG, 2, 'opacity=".3"')) + thung(true) + napN(1) + net("vach", VACH),
      fill: khoet(KHE + VET, mang("can", THUNGT)) + napN(1) + net("vach", VACH, 2),
      "fill-duo": khoet(KHE + VET, mang("can", THUNGT, 2, 'opacity=".4"')) + napN(1) + net("vach", VACH),
    };
  })(),
};
