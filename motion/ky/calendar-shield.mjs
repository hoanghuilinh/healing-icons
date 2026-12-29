import { spec, net } from "./_dung.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
import { chia } from "./link-2-slash.mjs";
import { veKhien, hoKhien, gioKhien } from "./file-shield.mjs";
const TO = "m9.5,14.9399v-2.9399c0-.8804.5176-1.6841,1.3193-2.0483l2.749-1.25c.2939-.1338.6074-.2017.9316-.2017s.6377.0679.9326.2021l1.0674.4851v-3.6873H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h5.6012c-.2186-.4556-.3512-.9729-.3512-1.5601Z";
const DUR = 900, T = 345, G = T + 175;
// Tờ lịch treo bị hất ngửa ra sau quanh hai khoen: nhìn thẳng thì gấu lịch co lên. Đầu lịch giữ nguyên, chỉ phần gấu (vat) trượt lên và cạnh trái ngắn lại đúng bấy nhiêu nên nét luôn đủ dày; mảng nhạt của Fill Duo co theo quanh mép đầu lịch.
const CO = 1.9, DAI = 4.5737 + Math.PI + 7, ngua = (k) => `${T}L 0, ${T + 105}O ${-k}, ${G}L ${-k}, ${G + 170}S ${0.17 * k}, ${G + 300}S 0`, nguaS = (k) => `${T}L 1, ${T + 105}O ${1 - k}, ${G}L ${1 - k}, ${G + 170}S ${1 + 0.17 * k}, ${G + 300}S 1`;
const L = lich({ canh: 8.023, day: 8.8237, to: TO, ho: hoKhien(14.5, 10.75) + hoKhien(14.5, 10.75, "g1", 0.05) }, (c) => veKhien(14.5, 10.75, c));
const VAT = net("vat", chia("M8.8237 15.75H4.25C3.14543 15.75 2.25 14.85457 2.25 13.75V6.75")), ngan = (h) => h.replace("v8.5a2 2 0 0 0 2 2H8.8237", "V6.75").replace(/v8\.5a2\.75 2\.75 0 0 0 2\.75 2\.75H8\.8237a.*?V7\.5/, "V7.5");
export default {
  y: "Khiên thu lùi ngả ra sau rồi giơ phắt lên chắn và dừng gấp, tờ lịch bị thúc bật ngửa ra sau quanh hai khoen treo, gấu lịch hất lên, rồi khiên hạ về và tờ lịch buông thẳng xuống",
  spec: spec(DUR, {
    khien: gioKhien(DUR, 14.5, 10.75, T), g1: { o: "14.5 14.35", tx: `${T}L 0, ${T + 105}O -.5, ${G}L -.5, ${G + 170}G 0`, ty: `${T}L 0, ${T + 105}O -.7, ${G}L -.7, ${G + 170}G 0` },
    vat: { o: "9 15.75", up: "trang", ty: ngua(CO), d: ngua(-CO / DAI) }, to: { o: "9 6.5", up: "trang", sy: nguaS(CO / 10) },
    ...nhac(DUR, { xuong: ngua(0.55), ngang: ngua(0.35) }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(L).map(([s, h]) => [s, s === "fill-duo" ? h.replace(/data-part="trang"/, 'data-part="to"') : ngan(h) + VAT])),
};
