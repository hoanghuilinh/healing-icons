import { spec, net, mang, den, track } from "./_dung.mjs";
import { gap, khung, tai, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 8.917V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H9.277", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25", L2T = "M5.75 9.75H9.75";
const KINH = "M14 16.25a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 1 0 0 4.5", CAN = "M15.59 15.59L17.25 17.25";
// Vành kính của Fill Duo: đường cong của hình gốc, đầu cán tròn vẽ bằng nét.
const VANH = "M14 11C12.3428 11 11 12.3428 11 14C11 15.6572 12.3428 17 14 17C14.5565 17 15.0775 16.8486 15.5241 16.5847L16.7 17.76L17.76 16.7L16.5847 15.5241C16.8486 15.0775 17 14.5565 17 14C17 12.3428 15.6572 11 14 11ZM12.5 14C12.5 13.1712 13.1712 12.5 14 12.5C14.8288 12.5 15.5 13.1712 15.5 14C15.5 14.8288 14.8288 15.5 14 15.5C13.1712 15.5 12.5 14.8288 12.5 14Z";
// Khoảng hở đi theo kính, cộng góc khuyết vốn có của trang (đi theo trang) nên trang giữ đúng dáng như hai bản Outline.
const HOC = "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8", HOK = den("quang", "M14 9.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9") + netDen("quang", CAN, 4.5), HO = den("than", HOC) + HOK, HOF = den("cho", HOC) + HOK;
const DUR = 940, T0 = 130, T1 = 590, [DX, DY] = [-3.5, -2.9], L = Math.hypot(DX, DY), RONG = 0.8;
// Dấu nằm sát mép 18 nên lúc động giữ lùi vào 0,18.
// Kính đi chéo vào trang qua khoảng trống giữa hai đầu nét viền, lượn một vòng hẹp trên dòng chữ rồi ra lại đúng khoảng trống đó.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a * Math.sin(2 * Math.PI * e); const lui = t < 937 ? 0.18 * Math.min(1, t / 3) : 0; return { tx: DX * a - (DY / L) * w - lui, ty: DY * a + (DX / L) * w - lui }; };
// Dòng chữ dưới ngắn lại vừa đủ để luôn cách vành kính, kính lùi ra tới đâu chữ hiện lại tới đó.
const NGA = "210L 0, 370O 2.5, 450L 2.5, 660G -.8, 820G 0", nga = track("r", NGA, DUR);
const chu = (t) => { const { tx, ty } = tam(t), g = (-tai(nga, t) * Math.PI) / 180, [x, y] = [5 + tx, ty - 3], cx = 9 + x * Math.cos(g) - y * Math.sin(g), dy = 17 + x * Math.sin(g) + y * Math.cos(g) - 9.75, h = 4.75 ** 2 - dy * dy, e = h > 0 ? cx - Math.sqrt(h) : 99; return { d: Math.min(0.97, Math.max(0, (10.25 - e) / 4.5)) }; };
const lia = khung(DUR, "14 14", undefined, tam, [3, 937, 939]);
delete lia.up;
export default {
  y: "Kính lúp lia một vòng vào giữa trang giấy để dò, dòng chữ chạy ra lại theo sau khi kính lùi về, trang giấy nghiêng ra nhường lối, góc giấy gập hé lên",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -8, 330G 14, 590G 0, 680G -3, 820G 0", s: "130O .88, 280G 1, 590G 1, 680G .94, 820G 1" },
    quang: { o: "14 14", up: "kinh", s: "130L 1, 250G .9, 470L .9, 600G 1" },
    // Fill: góc khuyết của trang khép lại lúc kính đi vào giữa trang, mở ra lại trước khi kính về.
    cho: { o: "17 17.5", up: "than", s: "180L 1, 310G .02, 430L .02, 570G 1" },
    than: { o: "9 17", r: NGA },
    d2: { up: "than", ...khung(DUR, "5.75 9.75", "than", chu) },
    ...gap(DUR, "300L 1, 430O .4, 620G 1.06, 780G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("d2", L2) + net("kinh", KINH, 2) + net("kinh", CAN, 2),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("d2", L2) + net("kinh", KINH) + net("kinh", CAN),
    fill: trangTo(HOF + netDen("than", L1) + netDen("d2", L2T)) + net("kinh", KINH, 2) + net("kinh", CAN, 2),
    "fill-duo": trangDuo(HOF) + net("than", L1) + net("d2", L2) + mang("kinh", VANH, 1, 'fill-rule="evenodd"') + net("kinh", CAN),
  },
};
