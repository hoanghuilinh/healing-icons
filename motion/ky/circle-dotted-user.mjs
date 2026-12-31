import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { DAU, DAUT } from "./circle-user-check.mjs";
const THAN = "M12 21.6667C13.876 21.6667 15.6213 21.124 17.1027 20.1987C16.4613 17.972 14.432 16.3333 12 16.3333S7.5387 17.972 6.8973 20.1987C8.38 21.124 10.124 21.6667 12 21.6667Z", THANT = "M5.9363 19.9231C6.694 17.2868 9.1028 15.334 12 15.334C14.8977 15.334 17.3045 17.2872 18.0636 19.9225C18.1872 20.3517 18.0113 20.8108 17.6325 21.0475C15.9999 22.0672 14.0721 22.6673 12 22.6673C9.9277 22.6673 8.0015 22.0672 6.368 21.0476C5.9891 20.8112 5.8129 20.3523 5.9363 19.9231Z";
// Vòng có 16 chỗ chấm cách nhau 22,5 độ; bốn chỗ ở đáy khuất sau vai nên hình nghỉ chỉ thấy 12. Quay đúng bốn nấc (90 độ) thì hình trùng lại.
const DUR = 900, BUOC = 22.5, goc = (k) => 11.25 + BUOC * k, KHUAT = [2, 3, 4, 5];
const cham = (k) => { const a = (goc(k) * Math.PI) / 180, x = 12 + 9.6667 * Math.cos(a), y = 12 + 9.6667 * Math.sin(a); return [x, y]; };
const em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u);
// Vào nhanh, đi đều, ra êm: mỗi khung hình quay dưới một phần ba nấc nên mắt không thấy chấm chạy ngược.
const deu = (u, m = 0.25) => { const v = 1 / (1 - m); return u < m ? (v * u * u) / (2 * m) : u > 1 - m ? 1 - (v * (1 - u) ** 2) / (2 * m) : v * (u - m / 2); };
const MOC = [[0, 0], [150, -5.5, em], [185, -5.5, em], [525, 94, deu], [670, 89, muot], [790, 90, muot]];
const quay = (t) => { const i = MOC.findIndex((m) => t <= m[0]); if (i < 1) return i ? 90 : 0; const [a, u] = MOC[i - 1], [b, v, e] = MOC[i]; return u + (v - u) * e((t - a) / (b - a)); };
// Chấm nhỏ dần rồi khuất khi trôi tới sau vai, ló ra lớn dần ở vai bên kia.
const ro = (k, t) => { const g = Math.abs((((goc(k) + quay(t) - 90) % 360) + 540) % 360 - 180); return Math.min(1, Math.max(0, (g - 44) / 10)); };
const vong = (c) => Array.from({ length: 16 }, (_, k) => { const [x, y] = cham(k).map((v) => +v.toFixed(3)); return mang(`c${k}`, `M${x} ${+(y - 1).toFixed(3)}a1 1 0 1 0 0 2a1 1 0 1 0 0-2`, c, KHUAT.includes(k) ? AN : ""); }).join("");
const cacCham = Object.fromEntries(Array.from({ length: 16 }, (_, k) => {
  const o = cham(k).map((v) => v.toFixed(3)).join(" "), dong = Array.from({ length: DUR }, (_, t) => ro(k, t)).some((s, _, a) => s !== a[0]);
  return [`c${k}`, dong || KHUAT.includes(k) ? khung(DUR, o, "vong", (t) => ({ s: Math.max(0.02, ro(k, t)), op: ro(k, t) > 0.18 ? 1 : 0 })) : { o, up: "vong" }];
}));
export default {
  y: "Người thụp xuống trong lúc vòng chấm vặn ngược lấy đà, rồi trồi vọt lên khi vòng chấm quay bốn nấc quanh mình, chấm khuất sau vai bên này ló ra ở vai bên kia, rồi cả hai yên vị",
  spec: spec(DUR, {
    vong: khung(DUR, "12 12", undefined, (t) => ({ r: quay(t) })),
    ...cacCham,
    than: { o: "12 22.6667", sx: "185L 1, 420O .96, 475L .96, 645G 1", sy: "150O .9, 185L .9, 420O 1.09, 475L 1.09, 645G .98, 785G 1", ty: "150O .7333, 185L .7333, 420O -.9333, 475L -.9333, 645G .2, 785G 0" },
    dau: { o: "12 10.3333", ty: "150O 1.8, 185L 1.8, 440O -2.3333, 495L -2.3333, 670G .4, 800G 0" },
  }, { tron: true }),
  ve: {
    outline: vong(1) + net("than", THAN, 2) + net("dau", DAU, 2),
    "outline-duo": vong(1) + mang("than", THAN, 2, 'opacity=".3"') + mang("dau", DAU, 2, 'opacity=".3"') + net("than", THAN) + net("dau", DAU),
    fill: vong(1) + mang("than", THANT, 2) + mang("dau", DAUT, 2),
    "fill-duo": mo(0.4, vong(2)) + mang("than", THANT) + mang("dau", DAUT),
  },
};
