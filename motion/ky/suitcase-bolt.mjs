import { spec, net, mang, den, track } from "./_dung.mjs";
import { danh } from "./folder-bolt.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { tai } from "./file.mjs";
import { giua, chuan, noi, noiHo, dat } from "./suitcase-alert.mjs";
const SET = "M15.417 13.75H12.75L15 10.25L14.083 13.25H16.75L14.5 16.75Z";
const SETT = "M17.4082 12.8906c-.1318-.2407-.3838-.3906-.6582-.3906h-1.6533l.6201-2.0308c.1104-.3584-.0615-.7422-.4014-.8999-.3379-.1548-.7432-.0405-.9463.2749l-2.25 3.5c-.1484.231-.1592.5244-.0273.7651s.3838.3906.6582.3906h1.6533l-.6201 2.0308c-.1104.3584.0615.7422.4014.8999.1016.0469.209.0693.3154.0693.248 0 .4893-.1235.6309-.3442l2.25-3.5c.1484-.231.1592-.5244.0273-.7651Z";
// Fill: hình đã chuẩn hoá của web.
const SETN = "M17.408 12.89a.75.75 0 0 0-.658-.39h-1.653l.62-2.03a.749.749 0 0 0-1.348-.626l-2.25 3.5a.75.75 0 0 0 .631 1.156h1.653l-.62 2.03a.749.749 0 0 0 1.348.626l2.25-3.5a.75.75 0 0 0 .027-.765";
const DUR = 880, T = 330, B = T + 190;
// Đầu nét vai phải của vali ở ngay trên tia sét, nên sét rút chếch vào lòng vali chứ không rút thẳng lên.
const SETD = danh(DUR, 14.75, 17, T, { rx: -1.3, ry: -2.1, ng: -8, le: 0 });
// Vali bị sét hất trượt ngang; quai theo quán tính ở lại rồi quật theo, mỗi nhát một lần, nhát sau nhẹ hơn.
const THAN_VALI = { o: "2.5 16", tx: `${T}L 0, ${T + 85}O -.66, ${B}G -.15, ${B + 80}O -.5, ${B + 230}G .1, ${B + 310}G 0`, r: `${T}L 0, ${T + 85}O -1.3, ${B}F 0, ${B + 80}O -.8, ${B + 210}G 0` };
const nua = (w) => giua(DUR, [14.75, 13.5], THAN_VALI, SETD, w);
const NUA = [1, 2, 3, 4, 5, 6, 7, 8], HO = [["set", 4.15], ...NUA.map((i) => [`ho${i}`, 4.15])].map(([p, w]) => den(p, "M12.75 13.75L15 10.25L16.75 13.25L14.5 16.75L15.417 13.75Z", `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`)).join("") + noiHo("bac");
// Lúc sét rút lên: nối phẳng góc trái với mũi dưới của khoảng hở, chỗ gặp đáy vali không còn bậc.
const [RS, XS, YS, SS] = ["r", "tx", "ty", "sy"].map((k) => { const m = track(k, SETD[k], DUR); return (t) => tai(m, t); }), bac = noi(DUR, (t) => { const o = [14.75, 17], p = { r: RS(t), tx: XS(t), ty: YS(t), sy: SS(t) }; return [dat([12.75, 13.75], o, p), 1.9, dat([14.5, 16.75], o, p), 1.98, 0.9 * (1 - Math.min(1, -YS(t) / 1.4))]; });
export default {
  y: "Tia sét rút lên ngả ra sau rồi đánh xuống một nhát mạnh, thêm một nhát nhẹ, mỗi nhát hất vali trượt ngang sang trái, quai xách bị bỏ lại rồi quật theo",
  spec: spec(DUR, {
    set: SETD, ...Object.fromEntries(NUA.map((i) => [`ho${i}`, nua(i / 9)])),
    bac, than: THAN_VALI,
    quai: { o: "9 5", up: "than", k: `${T}L 0, ${T + 70}O -15, ${B}G 6, ${B + 75}O -8, ${B + 215}G 2.5, ${B + 310}G 0` },
  }, { tron: true }),
  // Vai vali của riêng hình này được web chuẩn hoá thành cung 2,753.
  ve: ((v) => ({ ...v, fill: v.fill.replaceAll("A2.75 2.75", "A2.753 2.753") }))(chuan(vali({
    mep: [7.5231, 10.1528], ho: HO, hoN: HO,
    nen: "M10.7764 14.8301C10.3799 14.107 10.4112 13.2271 10.8575 12.5332L13.1075 9.0332C13.5245 8.3857 14.2325 8.00049 15.002 8.00049C15.3282 8.00049 15.6446 8.0698 15.9415 8.2066C16.0372 8.251 16.2287 8.09772 16.2501 8.03522V6.75C16.2501 5.645 15.3551 4.75 14.2501 4.75H3.75012C2.64512 4.75 1.75012 5.645 1.75012 6.75V13.25C1.75012 14.355 2.64512 15.25 3.75012 15.25H10.5939C10.7374 15.1922 10.8602 14.9829 10.7764 14.8301Z",
    // Fill: hình đã chuẩn hoá của web; Fill Duo: hình gốc.
    to: "M12.377 16L12.386 15.97a2.25 2.25 0 0 1-1.529-3.437l2.25-3.5a2.24 2.24 0 0 1 1.895-1.032q.49 0 .938.205c.477.22 .838.595 1.06 1.036V",
    toD: "M12.3767 16L12.3857 15.9702c-.6768-.1108-1.2734-.5269-1.6094-1.1401-.3965-.7231-.3652-1.603.0811-2.2969l2.25-3.5c.416-.647 1.124-1.0322 1.8945-1.0322.3262 0 .6416.0688.9385.2046.4764.2212.8372.595 1.0596 1.0361V",
  }, (c, s) => (/fill/.test(s) ? mang("set", s === "fill" ? SETN : SETT, c) : mang("set", SET, c) + net("set", SET, c))))),
};
