import { spec, net, mang, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { nhaKhuyet, hichNha } from "./house-link.mjs";
const KINH = "M14 16.25C15.243 16.25 16.25 15.243 16.25 14C16.25 12.757 15.243 11.75 14 11.75C12.757 11.75 11.75 12.757 11.75 14C11.75 15.243 12.757 16.25 14 16.25Z", CAN = "M15.59 15.59L17.25 17.25";
const KINHT = "M14 11C12.3428 11 11 12.3428 11 14C11 15.6572 12.3428 17 14 17C14.5564 17 15.0774 16.8486 15.5241 16.5848L16.7197 17.7803C17.0125 18.0732 17.4874 18.0732 17.7803 17.7803C18.0732 17.4875 18.0732 17.0126 17.7803 16.7197L16.5847 15.5241C16.8486 15.0775 17 14.5565 17 14C17 12.3428 15.6572 11 14 11ZM12.5 14C12.5 13.1712 13.1712 12.5 14 12.5C14.8288 12.5 15.5 13.1712 15.5 14C15.5 14.8288 14.8288 15.5 14 15.5C13.1712 15.5 12.5 14.8288 12.5 14Z";
const dia = (r) => `M14 ${14 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const DUR = 930, T0 = 130, T1 = 580, [DX, DY] = [-3.4, -2.8], L = Math.hypot(DX, DY), RONG = 0.35;
// Kính chui chéo vào lòng nhà qua khoảng trống giữa hai đầu nét, lượn một vòng hẹp rồi ra lại đúng khoảng đó, như bag-search. Cán chạm mép 18 nên nép vào 0,16 tới sát lúc hết.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a ** 3 * Math.sin(2 * Math.PI * e), nep = t < 2 ? -0.08 * t : t >= DUR - 1 ? 0 : -0.16; return { tx: nep + DX * a - (DY / L) * w, ty: nep + DY * a + (DX / L) * w }; };
const lia = khung(DUR, "14 14", undefined, tam, [2, DUR - 3, DUR - 1]);
delete lia.up;
// Hai lỗ ở một phần ba và hai phần ba quãng đường nối lỗ quanh kính với chỗ khuyết sẵn, để mép nhà trơn, không có ngạnh.
const phan = (k) => ({ ...lia, ...Object.fromEntries(["tx", "ty"].map((c) => [c, lia[c].replace(/L (-?[\d.]+)/g, (_, x) => `L ${(x * k).toFixed(4)}`)])) });
export default {
  y: "Kính lúp chui vào lòng nhà lia một vòng để tìm, nhà từ từ nghiêng nhấc một bên lên cho soi, kính lùi ra thì nhà đặt xuống lún một nhịp",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -8, 330G 9, 580G 0, 680G -3, 820G 0", s: "130O .86, 280G .86, 460L .86, 580G 1, 680G .95, 820G 1" },
    quang: { o: "14 14", up: "kinh", s: "130L 1, 250G .95, 460L .95, 600G 1" },
    lo1: phan(1 / 3), lo2: phan(2 / 3),
    // Nhấc chậm và thấp, giữ lâu cho kính soi.
    ...hichNha(190, { do_: 4.6, dai: 210, giu: 65, roi: 150, lun: 0.955, lang: 240 }),
  }, { tron: true }),
  ve: nhaKhuyet({
    mep: [8.917, 9.27661], ho: den("quang", dia(4.35)) + netDen("quang", CAN, 4.3) + den("lo1", dia(4.3)) + den("lo2", dia(4.3)),
    nen: "L15.0977 9.63486C14.7463 9.54683 14.3786 9.5001 14 9.5001C11.5144 9.5001 9.5 11.5145 9.5 14.0001C9.50001 14.6816 9.65179 15.3275 9.92285 15.9063L4.75 16.2501",
    to: "V9.96762C15.3975 9.66829 14.7185 9.5 14 9.5C11.5144 9.5 9.5 11.5144 9.5 14C9.5 15.1526 9.93314 16.2039 10.6456 17",
  }, (c, s) => (/fill/.test(s) ? mang("kinh", KINHT, c, 'fill-rule="evenodd"') : net("kinh", KINH, c) + net("kinh", CAN, c))),
};
