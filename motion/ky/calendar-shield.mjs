import { spec, net } from "./_dung.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
import { chia } from "./link-2-slash.mjs";
import { veKhien, hoKhien, gioKhien } from "./file-shield.mjs";
const TO = "m12.6667,19.9199v-3.9199c0-1.1739.6901-2.2455,1.7591-2.7311l3.6653-1.6667c.3919-.1784.8099-.2689 1.2421-.2689s.8503.0905 1.2435.2695l1.4232.6468v-4.9164H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h7.4683c-.2915-.6075-.4683-1.2972-.4683-2.0801Z";
const DUR = 900, T = 345, G = T + 175;
// Tờ lịch treo bị hất ngửa ra sau quanh hai khoen: nhìn thẳng thì gấu lịch co lên. Đầu lịch giữ nguyên, chỉ phần gấu (vat) trượt lên và cạnh trái ngắn lại đúng bấy nhiêu nên nét luôn đủ dày; mảng nhạt của Fill Duo co theo quanh mép đầu lịch.
const CO = 2.5333, DAI = 6.0983 + (Math.PI * 4) / 3 + 9.3333, ngua = (k) => `${T}L 0, ${T + 105}O ${-k}, ${G}L ${-k}, ${G + 170}S ${0.17 * k}, ${G + 300}S 0`, nguaS = (k) => `${T}L 1, ${T + 105}O ${1 - k}, ${G}L ${1 - k}, ${G + 170}S ${1 + 0.17 * k}, ${G + 300}S 1`;
const L = lich({ canh: 10.6973, day: 11.7649, to: TO, ho: hoKhien(19.3333, 14.3333) + hoKhien(19.3333, 14.3333, "g1", 0.0667) }, (c) => veKhien(19.3333, 14.3333, c));
const VAT = net("vat", chia("M11.7649 21H5.6667C4.1939 21 3 19.8061 3 18.3333V9")), ngan = (h) => h.replace("v11.3333a2.6667 2.6667 0 0 0 2.6667 2.6667H11.7649", "V9").replace(/v11\.3333a3\.6667 3\.6667 0 0 0 3\.6667 3\.6667H11\.7649a.*?V10/, "V10");
export default {
  y: "Khiên thu lùi ngả ra sau rồi giơ phắt lên chắn và dừng gấp, tờ lịch bị thúc bật ngửa ra sau quanh hai khoen treo, gấu lịch hất lên, rồi khiên hạ về và tờ lịch buông thẳng xuống",
  spec: spec(DUR, {
    khien: gioKhien(DUR, 19.3333, 14.3333, T), g1: { o: "19.3333 19.1333", tx: `${T}L 0, ${T + 105}O -.6667, ${G}L -.6667, ${G + 170}G 0`, ty: `${T}L 0, ${T + 105}O -.9333, ${G}L -.9333, ${G + 170}G 0` },
    vat: { o: "12 21", up: "trang", ty: ngua(CO), d: ngua(-CO / DAI) }, to: { o: "12 8.6667", up: "trang", sy: nguaS(CO / 13.3333) },
    ...nhac(DUR, { xuong: ngua(0.7333), ngang: ngua(0.4667) }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(L).map(([s, h]) => [s, s === "fill-duo" ? h.replace(/data-part="trang"/, 'data-part="to"') : ngan(h) + VAT])),
};
