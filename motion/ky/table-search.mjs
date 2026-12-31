import { spec, net, mang, AN } from "./_dung.mjs";
import { keChu, bangDau } from "./table-download.mjs";
import { doiHinh } from "./table-cols-plus.mjs";
const KINH = "M16.6667 19.6667C18.3235 19.6667 19.6667 18.32 19.6667 16.6667C19.6667 15.0133 18.3235 13.6667 16.6667 13.6667C15.0099 13.6667 13.6667 15.0133 13.6667 16.6667C13.6667 18.32 15.0099 19.6667 16.6667 19.6667Z", CAN = "M18.7867 18.7867L21 21";
// Hai bản tô: vành liền cán của hình gốc.
const KINHT = "M20.1 18.68C20.4507 18.0932 20.6667 17.4 20.6667 16.6667C20.6667 14.4667 18.872 12.6667 16.6667 12.6667C14.4613 12.6667 12.6667 14.4667 12.6667 16.6667C12.6667 18.8667 14.4613 20.6667 16.6667 20.6667C17.4067 20.6667 18.0907 20.4533 18.6853 20.1067L20.2933 21.7069C20.488 21.9069 20.744 22.0001 21 22.0001C21.256 22.0001 21.512 21.9071 21.7067 21.7069C22.0973 21.3203 22.0973 20.6801 21.7067 20.2933L20.1 18.68ZM14.6667 16.6667C14.6667 15.56 15.564 14.6667 16.6667 14.6667C17.7693 14.6667 18.6667 15.56 18.6667 16.6667C18.6667 17.2133 18.4427 17.72 18.0827 18.0801H18.0773C17.716 18.44 17.2173 18.6667 16.6667 18.6667C15.564 18.6667 14.6667 17.7733 14.6667 16.6667Z";
// Kính đi trọn một vòng tròn bán kính R trong ô bảng, theo chiều kim đồng hồ từ góc dưới phải: qua cột đầu, qua hàng tiêu đề rồi về. LUI: quãng lùi ra góc lúc lấy đà.
const DUR = 900, [T0, T1, N, R, LUI] = [140, 590, 24, 1.9333, 0.9333], n3 = (v) => +v.toFixed(3);
const vong = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.45 * u + 0.55 * u * u * (3 - 2 * u), g = Math.PI * (0.25 + 2 * e), r = R + LUI * Math.max(0, 1 - u / 0.3) ** 2; return { t: Math.round(T0 + (T1 - T0) * u), x: r * Math.cos(g) - R * Math.SQRT1_2, y: r * Math.sin(g) - R * Math.SQRT1_2 }; });
const moc = (k) => `${vong.map((v, i) => `${v.t}${i ? "L" : "O"} ${n3(v[k])}`).join(", ")}, 700G ${k === "x" ? -0.1333 : 0.1333}, 820G 0`;
/** Đường kẻ bị kính lùa: bắt đầu lúc a, xa nhất lúc b, giữ tới c. */
const ne = (a, b, c, x) => [[a, "L", 0], [b, "S", x], [c, "L", x], [c + 180, "G", -x * 0.14], [c + 310, "G", 0]];
export default {
  y: "Kính lúp lùi ra góc rồi lia trọn một vòng trong ô bảng để dò, tới gần cột đầu thì đường kẻ dọc né sang trái, lên gần tiêu đề thì đường kẻ ngang né lên, kính về chỗ thì hai đường lần lượt trả về",
  spec: spec(DUR, {
    kinh: { o: "16.6667 16.6667", tx: moc("x"), ty: moc("y"), r: "140O -8, 330G 12, 480G 6, 600G -3, 730G 0", s: "140O .9, 290G 1, 590G 1.05, 710G .98, 830G 1" },
    than: { o: "4 20.6667", tx: "217L 0, 317S -.6667, 375L -.6667, 560G .1067, 690G 0", ty: "295L 0, 405S -.6, 465L -.6, 655G .1067, 790G 0", r: "295L 0, 405S -1.4, 465L -1.4, 655G .3, 790G 0" },
    // Miếng vá che chỗ hai nửa khung giáp nhau ở cạnh trên, hẹp hơn nét 0,08 mỗi bên.
    noi: { o: "9 9", up: "than", op: doiHinh(DUR).dong },
    ...keChu(DUR, ne(290, 400, 465, -1.6), ne(212, 312, 380, -1.6)),
  }, { tron: true }),
  ve: bangDau((c) => mang("noi", "M9 2.7467H12V4.5867H9Z", 1, AN) + net("kinh", KINH, c) + net("kinh", CAN, c), (c) => mang("kinh", KINHT, c, 'fill-rule="evenodd"')),
};
