import { spec, net, mang, den, track } from "./_dung.mjs";
import { danh } from "./folder-bolt.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { tai } from "./file.mjs";
import { giua, chuan, noi, noiHo, dat } from "./suitcase-alert.mjs";
const SET = "M20.556 18.3333H17L20 13.6667L18.7773 17.6667H22.3333L19.3333 22.3333Z";
const SETT = "M23.2109 17.1875c-.1757-.3209-.5117-.5208-.8776-.5208h-2.2044l.8268-2.7077c.1472-.4779-.082-.9896-.5352-1.1999-.4505-.2064-.9909-.054-1.2617.3665l-3 4.6667c-.1979.308-.2123.6992-.0364 1.0201s.5117.5208.8776.5208h2.2044l-.8268 2.7077c-.1472.4779.082.9896.5352 1.1999.1355.0625.2787.0924.4205.0924.3307 0 .6524-.1647.8412-.4589l3-4.6667c.1979-.308.2123-.6992.0364-1.0201Z";
// Fill: hình đã chuẩn hoá của web.
const SETN = "M23.2107 17.1867a1 1 0 0 0-.8773-.52h-2.204l.8267-2.7067a.9987.9987 0 0 0-1.7973-.8347l-3 4.6667a1 1 0 0 0 .8413 1.5413h2.204l-.8267 2.7067a.9987.9987 0 0 0 1.7973.8347l3-4.6667a1 1 0 0 0 .036-1.02";
const DUR = 880, T = 330, B = T + 190;
// Đầu nét vai phải của vali ở ngay trên tia sét, nên sét rút chếch vào lòng vali chứ không rút thẳng lên.
const SETD = danh(DUR, 19.6667, 22.6667, T, { rx: -1.7333, ry: -2.8, ng: -8, le: 0 });
// Vali bị sét hất trượt ngang; quai theo quán tính ở lại rồi quật theo, mỗi nhát một lần, nhát sau nhẹ hơn.
const THAN_VALI = { o: "3.3333 21.3333", tx: `${T}L 0, ${T + 85}O -.88, ${B}G -.2, ${B + 80}O -.6667, ${B + 230}G .1333, ${B + 310}G 0`, r: `${T}L 0, ${T + 85}O -1.3, ${B}F 0, ${B + 80}O -.8, ${B + 210}G 0` };
const nua = (w) => giua(DUR, [19.6667, 18], THAN_VALI, SETD, w);
const NUA = [1, 2, 3, 4, 5, 6, 7, 8], HO = [["set", 5.5333], ...NUA.map((i) => [`ho${i}`, 5.5333])].map(([p, w]) => den(p, "M17 18.3333L20 13.6667L22.3333 17.6667L19.3333 22.3333L20.556 18.3333Z", `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`)).join("") + noiHo("bac");
// Lúc sét rút lên: nối phẳng góc trái với mũi dưới của khoảng hở, chỗ gặp đáy vali không còn bậc.
const [RS, XS, YS, SS] = ["r", "tx", "ty", "sy"].map((k) => { const m = track(k, SETD[k], DUR); return (t) => tai(m, t); }), bac = noi(DUR, (t) => { const o = [19.6667, 22.6667], p = { r: RS(t), tx: XS(t), ty: YS(t), sy: SS(t) }; return [dat([17, 18.3333], o, p), 2.5333, dat([19.3333, 22.3333], o, p), 2.64, 1.2 * (1 - Math.min(1, -YS(t) / 1.8667))]; });
export default {
  y: "Tia sét rút lên ngả ra sau rồi đánh xuống một nhát mạnh, thêm một nhát nhẹ, mỗi nhát hất vali trượt ngang sang trái, quai xách bị bỏ lại rồi quật theo",
  spec: spec(DUR, {
    set: SETD, ...Object.fromEntries(NUA.map((i) => [`ho${i}`, nua(i / 9)])),
    bac, than: THAN_VALI,
    quai: { o: "12 6.6667", up: "than", k: `${T}L 0, ${T + 70}O -15, ${B}G 6, ${B + 75}O -8, ${B + 215}G 2.5, ${B + 310}G 0` },
  }, { tron: true }),
  // Vai vali của riêng hình này được web chuẩn hoá thành cung 2,753.
  ve: ((v) => ({ ...v, fill: v.fill.replaceAll("A2.75 2.75", "A2.753 2.753") }))(chuan(vali({
    mep: [10.0308, 13.5371], ho: HO, hoN: HO,
    nen: "M14.3685 19.7735C13.8399 18.8093 13.8816 17.6361 14.4767 16.7109L17.4767 12.0443C18.0327 11.1809 18.9767 10.6673 20.0027 10.6673C20.4376 10.6673 20.8595 10.7597 21.2553 10.9421C21.3829 11.0013 21.6383 10.797 21.6668 10.7136V9C21.6668 7.5267 20.4735 6.3333 19.0001 6.3333H5.0002C3.5268 6.3333 2.3335 7.5267 2.3335 9V17.6667C2.3335 19.14 3.5268 20.3333 5.0002 20.3333H14.1252C14.3165 20.2563 14.4803 19.9772 14.3685 19.7735Z",
    // Fill: hình đã chuẩn hoá của web; Fill Duo: hình gốc.
    to: "M16.5027 21.3333L16.5147 21.2933a3 3 0 0 1-2.0387-4.5827l3-4.6667a2.9867 2.9867 0 0 1 2.5267-1.376q.6533 0 1.2507.2733c.636.2933 1.1173.7933 1.4133 1.3813V",
    toD: "M16.5023 21.3333L16.5143 21.2936c-.9024-.1477-1.6979-.7025-2.1459-1.5201-.5287-.9641-.4869-2.1373.1081-3.0625l3-4.6667c.5547-.8627 1.4987-1.3763 2.526-1.3763.4349 0 .8555.0917 1.2513.2728.6352.2949 1.1163.7933 1.4128 1.3815V",
  }, (c, s) => (/fill/.test(s) ? mang("set", s === "fill" ? SETN : SETT, c) : mang("set", SET, c) + net("set", SET, c))))),
};
