import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { xeTai, nhunXe } from "./truck-check.mjs";
const KINH = "M4 7a3 3 0 1 0 0-6a3 3 0 1 0 0 6", CAN = "M6.12 6.12L8.3333 8.3333";
const VANH = "M4 0C1.7907 0 0 1.7907 0 4C0 6.2093 1.7907 8 4 8C4.7413 8 5.436 7.7987 6.032 7.4467L7.6267 9.04C8.0173 9.4307 8.6493 9.4307 9.04 9.04C9.4307 8.6493 9.4307 8.0173 9.04 7.6267L7.4467 6.032C7.7987 5.436 8 4.7413 8 4C8 1.7907 6.2093 0 4 0ZM2 4C2 2.8947 2.896 2 4 2C5.104 2 6 2.8947 6 4C6 5.1053 5.104 6 4 6C2.896 6 2 5.1053 2 4Z";
const dia = (r) => `M4 ${4 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const DUR = 900, T0 = 130, T1 = 590, [DX, DY] = [2.5333, 5.0667], L = Math.hypot(DX, DY), RONG = -0.8;
// Hai đầu nét của thùng xe cách nhau vừa đủ một kính thu nhỏ: kính vào đúng theo đường vuông góc ở giữa khe đó, lượn một vòng hẹp trong thùng rồi ra lại lối cũ.
// Kính chạm hai mép 0 bên trái và bên trên nên lúc động nép vào 0,14 tới sát lúc hết.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a ** 3 * Math.sin(2 * Math.PI * e), nep = t < 2 ? 0.07 * t : t >= DUR - 1 ? 0 : 0.1867; return { tx: nep + DX * a - (DY / L) * w, ty: nep + DY * a + (DX / L) * w }; };
const lia = khung(DUR, "4 4", undefined, tam, [2, DUR - 3, DUR - 1]);
delete lia.up;
// Vạt nối lỗ quanh kính ra ngoài xe, xuất phát đúng hai điểm chỗ khuyết cắt cạnh trái và nóc: lúc nghỉ nằm trọn ngoài xe, lúc động mép khuyết trơn.
const HO = den("vat", "M4 4L.1333 8.32L-13.2 1.6533V-16H5.8133L9.7667 3.356z") + den("quang", dia(5.8667)) + netDen("quang", CAN, 5.8);
const ve = xeTai({
  v: 0.6667, vD: 0.6661, noc: 10.9887, vai: 10.3235,
  nen: [1, "M1 9.3333L1.4362 9.4263C2.2136 9.7942 3.0828 10 4 10C4.5374 10 5.0584 9.9293 5.5541 9.7968L6.212 10.4547C7.3835 11.6262 9.283 11.6262 10.4546 10.4547C11.6262 9.2831 11.6262 7.3836 10.4546 6.212L9.7967 5.5541C9.9015 5.1623 9.9676 4.7547 9.9907 4.3355V4", 4],
  to: "M0 8.468C1.0613 9.4213 2.464 10 4.004 10C4.54 10 5.0613 9.9293 5.5573 9.796L6.216 10.4547C7.3867 11.6267 9.2867 11.6267 10.4587 10.4547C11.6293 9.2827 11.6293 7.384 10.4587 6.212L9.8 5.5533C9.9333 5.0573 10.004 4.536 10.004 4C10.004 3.7747 9.9907 3.552 9.9667 3.3333",
  toD: "M0 8.472C1.0613 9.4227 2.464 10 4 10C4.536 10 5.0573 9.9293 5.5533 9.796L6.212 10.4547C7.384 11.6267 9.2827 11.6267 10.4547 10.4547C11.6267 9.2827 11.6267 7.384 10.4547 6.212L9.796 5.5533C9.9293 5.0573 10 4.536 10 4C10 3.7747 9.988 3.552 9.964 3.3333",
  ho: HO,
}, (c, s) => (/fill/.test(s) ? mang("kinh", VANH, c, 'fill-rule="evenodd"') : net("kinh", KINH, c) + net("kinh", CAN, c)));
// Kính vào lòng thùng nên nền nhạt Outline Duo cũng hở theo kính.
ve["outline-duo"] = ve["outline-duo"].replace(/<g data-lop="" opacity="0\.3">.*?<\/g>/, (g) => khoet(HO, g, "n"));
export default {
  y: "Kính lúp lách qua góc hở vào giữa thùng xe lượn một vòng tìm hàng, thùng xe trĩu lún trên giảm xóc cho soi, kính lùi ra thì xe nẩy lên và đứng yên, bánh bám đất",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -10, 330G 14, 590G 0, 690G -3, 820G 0", s: "130O .8, 460L .8, 600G 1, 690G .97, 820G 1" },
    vat: { ...lia, s: "130O .8, 250G .776, 460L .776, 600G 1" },
    quang: { o: "4 4", up: "kinh", s: "130L 1, 250G .97, 460L .97, 600G 1" },
    ...nhunXe(260, { v: 0.6667, lun: 1.0667, chui: 0.8, nay: 0.5333, dai: 170, giu: 70, ve: 170, het: DUR }),
  }, { tron: true }),
  ve,
};
