import { spec, net, mang, den, track } from "./_dung.mjs";
import { gap, khung, tai, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 11.8893V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H12.3693", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667", L2T = "M7.6667 13H13";
const KINH = "M18.6667 21.6667a3 3 0 1 0 0-6a3 3 0 1 0 0 6", CAN = "M20.7867 20.7867L23 23";
// Vành kính của Fill Duo: đường cong của hình gốc, đầu cán tròn vẽ bằng nét.
const VANH = "M18.6667 14.6667C16.4571 14.6667 14.6667 16.4571 14.6667 18.6667C14.6667 20.8763 16.4571 22.6667 18.6667 22.6667C19.4087 22.6667 20.1033 22.4648 20.6988 22.1129L22.2667 23.68L23.68 22.2667L22.1129 20.6988C22.4648 20.1033 22.6667 19.4087 22.6667 18.6667C22.6667 16.4571 20.8763 14.6667 18.6667 14.6667ZM16.6667 18.6667C16.6667 17.5616 17.5616 16.6667 18.6667 16.6667C19.7717 16.6667 20.6667 17.5616 20.6667 18.6667C20.6667 19.7717 19.7717 20.6667 18.6667 20.6667C17.5616 20.6667 16.6667 19.7717 16.6667 18.6667Z";
// Khoảng hở đi theo kính, cộng góc khuyết vốn có của trang (đi theo trang) nên trang giữ đúng dáng như hai bản Outline.
const HOC = "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", HOK = den("quang", "M18.6667 12.6667a6 6 0 1 0 0 12a6 6 0 1 0 0-12") + netDen("quang", CAN, 6), HO = den("than", HOC) + HOK, HOF = den("cho", HOC) + HOK;
const DUR = 940, T0 = 130, T1 = 590, [DX, DY] = [-4.6667, -3.8667], L = Math.hypot(DX, DY), RONG = 1.0667;
// Dấu nằm sát mép 24 nên lúc động giữ lùi vào 0,18.
// Kính đi chéo vào trang qua khoảng trống giữa hai đầu nét viền, lượn một vòng hẹp trên dòng chữ rồi ra lại đúng khoảng trống đó.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a * Math.sin(2 * Math.PI * e); const lui = t < 937 ? 0.24 * Math.min(1, t / 3) : 0; return { tx: DX * a - (DY / L) * w - lui, ty: DY * a + (DX / L) * w - lui }; };
// Dòng chữ dưới ngắn lại vừa đủ để luôn cách vành kính, kính lùi ra tới đâu chữ hiện lại tới đó.
const NGA = "210L 0, 370O 2.5, 450L 2.5, 660G -.8, 820G 0", nga = track("r", NGA, DUR);
const chu = (t) => { const { tx, ty } = tam(t), g = (-tai(nga, t) * Math.PI) / 180, [x, y] = [6.6667 + tx, ty - 4], cx = 12 + x * Math.cos(g) - y * Math.sin(g), dy = 22.6667 + x * Math.sin(g) + y * Math.cos(g) - 13, h = 6.3333 ** 2 - dy * dy, e = h > 0 ? cx - Math.sqrt(h) : 99; return { d: Math.min(0.97, Math.max(0, (13.6667 - e) / 6)) }; };
const lia = khung(DUR, "18.6667 18.6667", undefined, tam, [3, 937, 939]);
delete lia.up;
export default {
  y: "Kính lúp lia một vòng vào giữa trang giấy để dò, dòng chữ chạy ra lại theo sau khi kính lùi về, trang giấy nghiêng ra nhường lối, góc giấy gập hé lên",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -8, 330G 14, 590G 0, 680G -3, 820G 0", s: "130O .88, 280G 1, 590G 1, 680G .94, 820G 1" },
    quang: { o: "18.6667 18.6667", up: "kinh", s: "130L 1, 250G .9, 470L .9, 600G 1" },
    // Fill: góc khuyết của trang khép lại lúc kính đi vào giữa trang, mở ra lại trước khi kính về.
    cho: { o: "22.6667 23.3333", up: "than", s: "180L 1, 310G .02, 430L .02, 570G 1" },
    than: { o: "12 22.6667", r: NGA },
    d2: { up: "than", ...khung(DUR, "7.6667 13", "than", chu) },
    ...gap(DUR, "300L 1, 430O .4, 620G 1.06, 780G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("d2", L2) + net("kinh", KINH, 2) + net("kinh", CAN, 2),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("d2", L2) + net("kinh", KINH) + net("kinh", CAN),
    fill: trangTo(HOF + netDen("than", L1) + netDen("d2", L2T)) + net("kinh", KINH, 2) + net("kinh", CAN, 2),
    "fill-duo": trangDuo(HOF) + net("than", L1) + net("d2", L2) + mang("kinh", VANH, 1, 'fill-rule="evenodd"') + net("kinh", CAN),
  },
};
