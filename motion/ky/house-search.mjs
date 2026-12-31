import { spec, net, mang, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { nhaKhuyet, hichNha } from "./house-link.mjs";
const KINH = "M18.6667 21.6667C20.324 21.6667 21.6667 20.324 21.6667 18.6667C21.6667 17.0093 20.324 15.6667 18.6667 15.6667C17.0093 15.6667 15.6667 17.0093 15.6667 18.6667C15.6667 20.324 17.0093 21.6667 18.6667 21.6667Z", CAN = "M20.7867 20.7867L23 23";
const KINHT = "M18.6667 14.6667C16.4571 14.6667 14.6667 16.4571 14.6667 18.6667C14.6667 20.8763 16.4571 22.6667 18.6667 22.6667C19.4085 22.6667 20.1032 22.4648 20.6988 22.1131L22.2929 23.7071C22.6833 24.0976 23.3165 24.0976 23.7071 23.7071C24.0976 23.3167 24.0976 22.6835 23.7071 22.2929L22.1129 20.6988C22.4648 20.1033 22.6667 19.4087 22.6667 18.6667C22.6667 16.4571 20.8763 14.6667 18.6667 14.6667ZM16.6667 18.6667C16.6667 17.5616 17.5616 16.6667 18.6667 16.6667C19.7717 16.6667 20.6667 17.5616 20.6667 18.6667C20.6667 19.7717 19.7717 20.6667 18.6667 20.6667C17.5616 20.6667 16.6667 19.7717 16.6667 18.6667Z";
const dia = (r) => `M18.6667 ${18.6667 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const DUR = 930, T0 = 130, T1 = 580, [DX, DY] = [-4.5333, -3.7333], L = Math.hypot(DX, DY), RONG = 0.4667;
// Kính chui chéo vào lòng nhà qua khoảng trống giữa hai đầu nét, lượn một vòng hẹp rồi ra lại đúng khoảng đó, như bag-search. Cán chạm mép 24 nên nép vào 0,16 tới sát lúc hết.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a ** 3 * Math.sin(2 * Math.PI * e), nep = t < 2 ? -0.08 * t : t >= DUR - 1 ? 0 : -0.2133; return { tx: nep + DX * a - (DY / L) * w, ty: nep + DY * a + (DX / L) * w }; };
const lia = khung(DUR, "18.6667 18.6667", undefined, tam, [2, DUR - 3, DUR - 1]);
delete lia.up;
// Vạt nối lỗ quanh kính ra ngoài nhà: hai cạnh xuất phát đúng hai điểm chỗ khuyết cắt vách và đáy, nên lúc nghỉ nằm trọn trong phần đã khuyết, lúc động mép vẫn trơn và góc nhà tù như hình gốc.
const VAT = "M18.6667 18.6667L21.244 13.472L34.6667 17.8667V33.8667H22.6667L14.344 22.5333z";
export default {
  y: "Kính lúp chui vào lòng nhà lia một vòng để tìm, nhà từ từ nghiêng nhấc một bên lên cho soi, kính lùi ra thì nhà đặt xuống lún một nhịp",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -8, 330G 9, 580G 0, 680G -3, 820G 0", s: "130O .86, 280G .86, 460L .86, 580G 1, 680G .95, 820G 1" },
    quang: { o: "18.6667 18.6667", up: "kinh", s: "130L 1, 250G .95, 460L .95, 600G 1" },
    vat: { ...lia, s: "130O .86, 250G .82, 460L .82, 580G 1" },
    // Nhấc chậm và thấp, giữ lâu cho kính soi.
    ...hichNha(190, { do_: 4.6, dai: 210, giu: 65, roi: 150, lun: 0.955, lang: 240 }),
  }, { tron: true }),
  ve: nhaKhuyet({
    mep: [11.8893, 12.3688], ho: den("quang", dia(5.8)) + netDen("quang", CAN, 5.7333) + den("vat", VAT),
    nen: "L20.1303 12.8465C19.6617 12.7291 19.1715 12.6668 18.6667 12.6668C15.3525 12.6668 12.6667 15.3527 12.6667 18.6668C12.6667 19.5755 12.8691 20.4367 13.2305 21.2084L6.3333 21.6668",
    to: "V13.2902C20.53 12.8911 19.6247 12.6667 18.6667 12.6667C15.3525 12.6667 12.6667 15.3525 12.6667 18.6667C12.6667 20.2035 13.2442 21.6052 14.1941 22.6667",
  }, (c, s) => (/fill/.test(s) ? mang("kinh", KINHT, c, 'fill-rule="evenodd"') : net("kinh", KINH, c) + net("kinh", CAN, c))),
};
