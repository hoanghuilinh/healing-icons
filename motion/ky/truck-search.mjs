import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { xeTai, nhunXe } from "./truck-check.mjs";
const KINH = "M3 5.25a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 1 0 0 4.5", CAN = "M4.59 4.59L6.25 6.25";
const VANH = "M3 0C1.343 0 0 1.343 0 3C0 4.657 1.343 6 3 6C3.556 6 4.077 5.849 4.524 5.585L5.72 6.78C6.013 7.073 6.487 7.073 6.78 6.78C7.073 6.487 7.073 6.013 6.78 5.72L5.585 4.524C5.849 4.077 6 3.556 6 3C6 1.343 4.657 0 3 0ZM1.5 3C1.5 2.171 2.172 1.5 3 1.5C3.828 1.5 4.5 2.171 4.5 3C4.5 3.829 3.828 4.5 3 4.5C2.172 4.5 1.5 3.829 1.5 3Z";
const dia = (r) => `M3 ${3 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const DUR = 900, T0 = 130, T1 = 590, [DX, DY] = [1.9, 3.8], L = Math.hypot(DX, DY), RONG = -0.6;
// Hai đầu nét của thùng xe cách nhau vừa đủ một kính thu nhỏ: kính vào đúng theo đường vuông góc ở giữa khe đó, lượn một vòng hẹp trong thùng rồi ra lại lối cũ.
// Kính chạm hai mép 0 bên trái và bên trên nên lúc động nép vào 0,14 tới sát lúc hết.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a ** 3 * Math.sin(2 * Math.PI * e), nep = t < 2 ? 0.07 * t : t >= DUR - 1 ? 0 : 0.14; return { tx: nep + DX * a - (DY / L) * w, ty: nep + DY * a + (DX / L) * w }; };
const lia = khung(DUR, "3 3", undefined, tam, [2, DUR - 3, DUR - 1]);
delete lia.up;
// Vạt nối lỗ quanh kính ra ngoài xe, xuất phát đúng hai điểm chỗ khuyết cắt cạnh trái và nóc: lúc nghỉ nằm trọn ngoài xe, lúc động mép khuyết trơn.
const HO = den("vat", "M3 3L.1 6.24L-9.9 1.24V-12H4.36L7.325 2.517z") + den("quang", dia(4.4)) + netDen("quang", CAN, 4.35);
const ve = xeTai({
  v: 0.5, vD: 0.4996, noc: 8.24152, vai: 7.74261,
  nen: [0.75, "M.75 7L1.07718 7.0697C1.66023 7.34566 2.31207 7.50001 3 7.50001C3.40308 7.50001 3.79381 7.44701 4.16557 7.34759L4.65898 7.841C5.53766 8.71968 6.96228 8.71968 7.84096 7.841C8.71964 6.96232 8.71964 5.5377 7.84096 4.65902L7.34755 4.16561C7.42615 3.87173 7.47573 3.56599 7.49306 3.25165V3", 3],
  to: "M0 6.351C.796 7.066 1.848 7.5 3.003 7.5C3.405 7.5 3.796 7.447 4.168 7.347L4.662 7.841C5.54 8.72 6.965 8.72 7.844 7.841C8.722 6.962 8.722 5.538 7.844 4.659L7.35 4.165C7.45 3.793 7.503 3.402 7.503 3C7.503 2.831 7.493 2.664 7.475 2.5",
  toD: "M0 6.354C.796 7.067 1.848 7.5 3 7.5C3.402 7.5 3.793 7.447 4.165 7.347L4.659 7.841C5.538 8.72 6.962 8.72 7.841 7.841C8.72 6.962 8.72 5.538 7.841 4.659L7.347 4.165C7.447 3.793 7.5 3.402 7.5 3C7.5 2.831 7.491 2.664 7.473 2.5",
  ho: HO,
}, (c, s) => (/fill/.test(s) ? mang("kinh", VANH, c, 'fill-rule="evenodd"') : net("kinh", KINH, c) + net("kinh", CAN, c)));
// Kính vào lòng thùng nên nền nhạt Outline Duo cũng hở theo kính.
ve["outline-duo"] = ve["outline-duo"].replace(/<g data-lop="" opacity="0\.3">.*?<\/g>/, (g) => khoet(HO, g, "n"));
export default {
  y: "Kính lúp lách qua góc hở vào giữa thùng xe lượn một vòng tìm hàng, thùng xe trĩu lún trên giảm xóc cho soi, kính lùi ra thì xe nẩy lên và đứng yên, bánh bám đất",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -10, 330G 14, 590G 0, 690G -3, 820G 0", s: "130O .8, 460L .8, 600G 1, 690G .97, 820G 1" },
    vat: { ...lia, s: "130O .8, 250G .776, 460L .776, 600G 1" },
    quang: { o: "3 3", up: "kinh", s: "130L 1, 250G .97, 460L .97, 600G 1" },
    ...nhunXe(260, { v: 0.5, lun: 0.8, chui: 0.8, nay: 0.4, dai: 170, giu: 70, ve: 170, het: DUR }),
  }, { tron: true }),
  ve,
};
