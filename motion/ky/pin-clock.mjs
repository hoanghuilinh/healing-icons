import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Dùng chung cho các pin-* có dấu ở góc dưới phải (clock, heart, link, lock, pen, refresh, search, settings, star): thân ghim hở góc và cách ghim phản ứng.
const DAU_GHIM = "C6.5817 2.3333 3 5.9173 3 10.3333C3 16.3333 8.8889 21 11 21.6667", GIOT = "M11 21.6667C13.1111 21 19 16.3333 19 10.3333C19 5.9173 15.4183 2.3333 11 2.3333C6.5817 2.3333 3 5.9173 3 10.3333C3 16.3333 8.8889 21 11 21.6667Z";
const VONG = "M11 13C12.4728 13 13.6667 11.8053 13.6667 10.3333C13.6667 8.8613 12.4728 7.6667 11 7.6667C9.5272 7.6667 8.3333 8.8613 8.3333 10.3333C8.3333 11.8053 9.5272 13 11 13Z";
const khoi = (x, y) => `M${x} ${y}c-4.9707 0-9 4.0319-9 9c0 3.3287 1.6282 6.2199 3.4532 8.3221c.9186 1.0584 1.9076 1.9415 2.8133 2.6082c.8889 .6544 1.7547 1.1426 2.4324 1.3566c.196 .0619 .4062 .0619 .6022 0c.6777-.214 1.5436-.7022 2.4324-1.3566c.9057-.6667 1.8946-1.5498 2.8133-2.6082c1.8251-2.1022 3.4532-4.9934 3.4532-8.3221c0-4.9681-4.0292-9-9-9Z`;
/**
 * Bốn style của ghim hở góc. Bộ phận: than (ghim), vong (lỗ tròn giữa ghim).
 * phai: nét ghim hai bản Outline từ đầu phải tới đỉnh, dạng "M18.9671 9.682C18.6345 5.5709 15.1983 2.3333 11 2.3333" ([outline, outline-duo] nếu khác nhau);
 * duoi: phần nối thêm sau mũi ghim (chuỗi hoặc [outline, outline-duo]); vien: thay cả nét khi hình gốc không vẽ tới mũi (pin-link).
 * ho, hoT, hoD: khoảng hở đi theo dấu ở Outline Duo, Fill, Fill Duo (các hình đen trong mặt nạ). khuyet: góc khuyết gắn với ghim ở Outline Duo.
 * cao: đỉnh khối Fill (2 ở đa số icon, 1.3333 ở pin-link, pin-pen, pin-settings). xD: hoành độ mũi ghim Fill Duo (12 ở pin-pen).
 * dau(c, s): hình dấu, c là màu, s là style.
 */
export const veGhim = ({ phai, duoi = "", vien, ho = "", hoT = ho, hoD = ho, khuyet = "", cao = 2, xD = 10.3333 }, dau) => {
  const hai = (v, i) => (Array.isArray(v) ? v[i] : v), vi = (i) => hai(vien, i) ?? hai(phai, i) + DAU_GHIM + hai(duoi, i), tamT = cao + 9;
  return {
    outline: net("vong", VONG) + net("than", vi(0)) + dau(2, "outline"),
    "outline-duo": khoet(den("vong", VONG) + ho + khuyet, mang("than", GIOT, 2, 'opacity=".3"'), "n") + net("vong", VONG) + net("than", vi(1)) + dau(1, "outline-duo"),
    fill: khoet(den("vong", `M11 ${tamT + 2.6667}a2.6667 2.6667 0 1 0 0-5.3334a2.6667 2.6667 0 0 0 0 5.3334Z`) + hoT, mang("than", khoi(11, cao)), "n") + dau(2, "fill"),
    "fill-duo": khoet(hoD, mang("than", khoi(xD, 1.3333), 2, 'opacity=".4"') + mang("vong", `M${xD} 6.6667a3.6667 3.6667 0 1 0 0 7.3333a3.6667 3.6667 0 1 0 0-7.3333Z`), "n") + dau(1, "fill-duo"),
  };
};
/** Dấu ở Fill thấp hơn, ở Fill Duo cao hơn hai bản Outline: mỗi bộ phận của dấu có ba bản cùng động tác, khác tâm: ten (Outline), tenT (Fill), tenD (Fill Duo). */
export const baBan = (bp, dT = 0.6667, dD = -0.6667) => Object.fromEntries(Object.entries(bp).flatMap(([n, { o, up, ...k }]) => {
  const [x, y] = o.split(" ").map(Number);
  return [["", 0], ["T", dT], ["D", dD]].map(([h, d]) => [n + h, { o: `${x} ${+(y + d).toFixed(4)}`, ...(up ? { up: up in bp ? up + h : up } : {}), ...k }]);
}));
export const BAN = { outline: "", "outline-duo": "", fill: "T", "fill-duo": "D" };
/**
 * Ghim đứng trên mũi nhọn, phản ứng đúng lúc cham (ms). Trả về hai bộ phận than và vong (lỗ tròn đi trễ hơn thân).
 * nghieng: góc ngả đầu tiên, dương là ngả về phía dấu (trong khung: âm tới -5, dương tới 8); giu: giữ góc đó bao lâu; lac: lần lắc ngược lại mạnh bằng mấy phần.
 * nhay: nảy khỏi mặt đất bao nhiêu (trong khung tới 1); dap: sau cham bao lâu thì mũi cắm lại xuống. Có nhay thì ghim lún và lắc lúc cắm xuống, không thì lún ngay lúc cham.
 * lun: bẹp trên mũi (0.85 đến 1); tam: hoành độ mũi ghim (11, hay 12 khi dấu nằm trong ghim); tre: lỗ tròn trễ bao nhiêu (âm: lỗ bị hích đi trước, dùng khi dấu lấn gần lỗ như pin-heart).
 * nhip: nhân thời gian phần lắc tắt dần; phải xong trước dur (từ lúc ngả hết hay cắm xuống cần 390 x nhip, có nhay thì 350 x nhip).
 */
export const ghim = (dur, { cham: T, nghieng: n = 0, giu = 0, lac = 0.6, nhay = 0, dap = 230, lun = 1, tam = 11, tre = 1.1, nhip: k = 1 }) => {
  const D = nhay ? T + dap : T, L1 = T + Math.max(95, dap * 0.42), L2 = D - Math.max(95, dap * 0.3), h = Math.sign(n || 1) * tre, v = Math.sign(n || 1) * Math.abs(tre), moc = (...m) => m.map(([t, e, v]) => `${+t.toFixed(2)}${e} ${+v.toFixed(4)}`).join(", ");
  const R = nhay ? D : T + 90 + giu, dau = nhay ? [[T, "L", 0], [L1, "O", n], [L2, "L", n], [D, "F", 0]] : [[T, "L", 0], [T + 90, "O", n], [T + 90 + giu, "L", n]];
  const b = (nhay ? 100 : 140) * k;
  return {
    than: {
      o: `${tam} 22.6667`, r: moc(...dau, [R + b, nhay ? "O" : "G", -n * lac], [R + b + 125 * k, "G", n * lac * 0.35], [R + b + 230 * k, "G", 0]),
      ...(nhay ? { ty: moc([T, "L", 0], [L1, "O", -nhay], [L2, "L", -nhay], [D, "F", 0]) } : {}),
      ...(lun < 1 ? { sy: moc([D, "L", 1], [D + 65, "O", lun], [D + 200, "G", 1 + (1 - lun) * 0.2], [D + 310, "G", 1]), sx: moc([D, "L", 1], [D + 65, "O", 1 + (1 - lun) * 0.3], [D + 200, "G", 1]) } : {}),
    },
    vong: {
      o: `${tam} 10.3333`, up: "than",
      tx: moc([T, "L", 0], [T + 70, "O", n ? -h : 0], ...(nhay ? [[D, "G", 0]] : [[R + 20, "G", -h * 0.3]]), [R + b + 25 * k, "G", n ? v * lac : 0], [R + b + 150 * k, "G", n ? -v * lac * 0.35 : 0], [R + b + 250 * k, "G", 0]),
      ...(nhay || lun < 1 ? { ty: moc([T, "L", 0], ...(nhay ? [[L1 - 20, "O", tre * 0.8], [D - 60, "G", -tre * 0.5]] : []), [D + 85, "O", (1 - lun) * 6], [D + 225, "G", -(1 - lun) * 3], [D + 335, "G", 0]) } : {}),
    },
  };
};
const DUR = 1000, T = 560, dia = (y) => `M18.6667 ${y - 5.3333}a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667Z`, quanh = (p, y, r) => den(p, `M18.6667 ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}Z`);
const Y = { outline: 18, "outline-duo": 18, fill: 18.6667, "fill-duo": 17.3333 };
const lui = (x) => `2L -.16, 95G -.16, 310G ${x}, ${T}L ${x}, ${T + 95}O -.16, 998.6L -.16, 999.3L 0`;
const DAU = baBan({
  dau: { o: "18.6667 18", s: `95O .9, 310G .99, ${T}L .99, ${T + 85}O .9, 810G 1`, tx: lui(-0.16), ty: lui(-0.16) },
  phut: { o: "18.6667 18", up: "dau", r: `70O -16, ${T + 15}S 367, 730G 360` },
  gio: { o: "18.6667 18", up: "dau", r: `95G -32, ${T + 15}S 5, 730G 0` },
});
// Kim chạy y như map-clock, file-clock. Dấu sát mép 24: lúc động giữ lùi vào 0,16.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, kim giờ nhích theo, đúng lúc điểm giờ mặt đồng hồ giật làm cây ghim bật ngả ra, lắc qua lắc lại quanh mũi nhọn rồi đứng yên",
  spec: spec(DUR, {
    ...ghim(DUR, { cham: T, nghieng: -4.8, lac: 1.25, lun: 0.93, nhip: 0.88, tre: 0.8 }),
    ...DAU, dauT: { ...DAU.dauT, ty: lui(-0.18).replaceAll("-.16", "-.18") }, // Fill sát mép dưới 24
  }, { tron: true }),
  ve: veGhim({
    phai: ["M18.9671 9.682C18.6345 5.5709 15.1983 2.3333 11 2.3333", "M18.9707 9.695C18.5477 5.2808 14.9665 2.3333 11 2.3333"], duoi: ["", "C11.1359 21.6237 11.2885 21.5628 11.4533 21.4876"],
    ho: quanh("dau", 18, 7.2), khuyet: quanh("than", 18, 7.3333), hoT: quanh("dauT", 18.6667, 7.3333), hoD: quanh("dauD", 17.3333, 7.3333),
  }, (c, s) => { const y = Y[s], h = BAN[s]; return khoet(netDen("gio" + h, `M18.6667 ${y}L20.8255 ${y + 0.8867}`) + netDen("phut" + h, `M18.6667 ${y}V${y - 2.3333}`), mang("dau" + h, dia(y), c), "k"); }),
};
