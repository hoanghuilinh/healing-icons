import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { DAU, DAUT } from "./circle-user-check.mjs";
const THAN = "M9 16.25C10.407 16.25 11.716 15.843 12.827 15.149C12.346 13.479 10.824 12.25 9 12.25S5.654 13.479 5.173 15.149C6.285 15.843 7.593 16.25 9 16.25Z", THANT = "M4.4522 14.9423C5.0205 12.9651 6.8271 11.5005 9 11.5005C11.1733 11.5005 12.9784 12.9654 13.5477 14.9419C13.6404 15.2638 13.5085 15.6081 13.2244 15.7856C11.9999 16.5504 10.5541 17.0005 9 17.0005C7.4458 17.0005 6.0011 16.5504 4.776 15.7857C4.4918 15.6084 4.3597 15.2642 4.4522 14.9423Z";
// Vòng có 16 chỗ chấm cách nhau 22,5 độ; bốn chỗ ở đáy khuất sau vai nên hình nghỉ chỉ thấy 12. Quay đúng bốn nấc (90 độ) thì hình trùng lại.
const DUR = 900, BUOC = 22.5, goc = (k) => 11.25 + BUOC * k, KHUAT = [2, 3, 4, 5];
const cham = (k) => { const a = (goc(k) * Math.PI) / 180, x = 9 + 7.25 * Math.cos(a), y = 9 + 7.25 * Math.sin(a); return [x, y]; };
const em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u);
// Vào nhanh, đi đều, ra êm: mỗi khung hình quay dưới một phần ba nấc nên mắt không thấy chấm chạy ngược.
const deu = (u, m = 0.25) => { const v = 1 / (1 - m); return u < m ? (v * u * u) / (2 * m) : u > 1 - m ? 1 - (v * (1 - u) ** 2) / (2 * m) : v * (u - m / 2); };
const MOC = [[0, 0], [150, -5.5, em], [185, -5.5, em], [525, 94, deu], [670, 89, muot], [790, 90, muot]];
const quay = (t) => { const i = MOC.findIndex((m) => t <= m[0]); if (i < 1) return i ? 90 : 0; const [a, u] = MOC[i - 1], [b, v, e] = MOC[i]; return u + (v - u) * e((t - a) / (b - a)); };
// Chấm nhỏ dần rồi khuất khi trôi tới sau vai, ló ra lớn dần ở vai bên kia.
const ro = (k, t) => { const g = Math.abs((((goc(k) + quay(t) - 90) % 360) + 540) % 360 - 180); return Math.min(1, Math.max(0, (g - 44) / 10)); };
const vong = (c) => Array.from({ length: 16 }, (_, k) => { const [x, y] = cham(k).map((v) => +v.toFixed(3)); return mang(`c${k}`, `M${x} ${+(y - 0.75).toFixed(3)}a.75 .75 0 1 0 0 1.5a.75 .75 0 1 0 0-1.5`, c, KHUAT.includes(k) ? AN : ""); }).join("");
const cacCham = Object.fromEntries(Array.from({ length: 16 }, (_, k) => {
  const o = cham(k).map((v) => v.toFixed(3)).join(" "), dong = Array.from({ length: DUR }, (_, t) => ro(k, t)).some((s, _, a) => s !== a[0]);
  return [`c${k}`, dong || KHUAT.includes(k) ? khung(DUR, o, "vong", (t) => ({ s: Math.max(0.02, ro(k, t)), op: ro(k, t) > 0.18 ? 1 : 0 })) : { o, up: "vong" }];
}));
export default {
  y: "Người thụp xuống trong lúc vòng chấm vặn ngược lấy đà, rồi trồi vọt lên khi vòng chấm quay bốn nấc quanh mình, chấm khuất sau vai bên này ló ra ở vai bên kia, rồi cả hai yên vị",
  spec: spec(DUR, {
    vong: khung(DUR, "9 9", undefined, (t) => ({ r: quay(t) })),
    ...cacCham,
    than: { o: "9 17", sx: "185L 1, 420O .96, 475L .96, 645G 1", sy: "150O .9, 185L .9, 420O 1.09, 475L 1.09, 645G .98, 785G 1", ty: "150O .55, 185L .55, 420O -.7, 475L -.7, 645G .15, 785G 0" },
    dau: { o: "9 7.75", ty: "150O 1.35, 185L 1.35, 440O -1.75, 495L -1.75, 670G .3, 800G 0" },
  }, { tron: true }),
  ve: {
    outline: vong(1) + net("than", THAN, 2) + net("dau", DAU, 2),
    "outline-duo": vong(1) + mang("than", THAN, 2, 'opacity=".3"') + mang("dau", DAU, 2, 'opacity=".3"') + net("than", THAN) + net("dau", DAU),
    fill: vong(1) + mang("than", THANT, 2) + mang("dau", DAUT, 2),
    "fill-duo": mo(0.4, vong(2)) + mang("than", THANT) + mang("dau", DAUT),
  },
};
