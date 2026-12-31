import { spec, net, mang, den, track } from "./_dung.mjs";
import { cuaSo, chamNhay } from "./window-download.mjs";
import { khung, tai, netDen } from "./file.mjs";
const TREN = "M21.6667 12.3433V6.3333C21.6667 4.8667 20.4733 3.6667 19 3.6667H5C3.5267 3.6667 2.3333 4.8667 2.3333 6.3333V17.6667C2.3333 19.1333 3.5267 20.3333 5 20.3333H", VIEN = TREN + "6.1333", DAY = "M5.3333 20.3333H11.8677";
const KINH = "M18.6667 21.6667C20.3235 21.6667 21.6667 20.32 21.6667 18.6667C21.6667 17.0133 20.3235 15.6667 18.6667 15.6667C17.0099 15.6667 15.6667 17.0133 15.6667 18.6667C15.6667 20.32 17.0099 21.6667 18.6667 21.6667Z", CAN = "M20.7867 20.7867L23 23";
const KINHT = "M23.7071 22.2929L22.1 20.6861C22.4513 20.0911 22.6667 19.4061 22.6667 18.6667C22.6667 16.4609 20.8724 14.6667 18.6667 14.6667C16.4609 14.6667 14.6667 16.4609 14.6667 18.6667C14.6667 20.8724 16.4609 22.6667 18.6667 22.6667C19.4063 22.6667 20.0909 22.4512 20.6859 22.1003L22.2929 23.7071C22.4883 23.9024 22.7441 24 23 24C23.2559 24 23.5117 23.9024 23.7071 23.7071C24.0977 23.3164 24.0977 22.6835 23.7071 22.2929ZM16.6667 18.6667C16.6667 17.5639 17.5639 16.6667 18.6667 16.6667C19.7695 16.6667 20.6667 17.5639 20.6667 18.6667C20.6667 19.2168 20.4432 19.7155 20.0827 20.0775C19.7155 20.4433 19.2168 20.6667 18.6668 20.6667C17.564 20.6667 16.6667 19.7695 16.6667 18.6667Z";
const DUR = 940, T0 = 140, T1 = 575, XA = 5.6;
// Kính lia ngang trong lòng cửa sổ: đi sang trái sát dưới thanh tiêu đề, lượn xuống, quét ngược về sát đáy. Dấu chạm 24 nên lúc động giữ lùi vào 0,16.
const LUI = track("tx", "4L .2133, 836L .2133, 936L .2, 939L .04, 940L 0", DUR);
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, l = tai(LUI, t); return { tx: -XA * a - l, ty: -1.2667 * a * (1 + Math.sin(2 * Math.PI * e)) - l }; };
const KHUNG = { tx: "205L 0, 385S -.5333, 470L -.5333, 660G .1333, 800G 0", ty: "205L 0, 385S -.8, 470L -.8, 660G .16, 800G 0", r: "205L 0, 385S -2.6, 470L -2.6, 660G .5, 800G 0" }, [kx, ky, kr] = ["tx", "ty", "r"].map((k) => track(k, KHUNG[k], DUR));
// Đầu nét đáy cửa sổ rụt lại trước kính, luôn cách vành trên 1 đơn vị, rồi chạy ra theo sau khi kính về.
const G = [2.3333, 10.6667], NGAN = 11.8677 - 5.3333;
const rut = (t) => { const { tx, ty } = tam(t), g = (-tai(kr, t) * Math.PI) / 180, x = 18.6667 + tx - G[0] - tai(kx, t), y = 18.6667 + ty - G[1] - tai(ky, t), cx = G[0] + x * Math.cos(g) - y * Math.sin(g), dy = 20.3333 - G[1] - x * Math.sin(g) - y * Math.cos(g), h = 6.4667 ** 2 - dy * dy; return { d: h > 0 ? Math.max(0, 11.8677 - cx + Math.sqrt(h)) / NGAN : 0 }; };
const lia = khung(DUR, "18.6667 18.6667", undefined, tam, [4, 836, 936, 939]);
delete lia.up;
const kinh = (c, s) => (/fill/.test(s) ? mang("kinh", KINHT, c) : net("kinh", KINH, c) + net("kinh", CAN, c));
const ve = cuaSo({
  vien: VIEN,
  // Bản Fill: viền là một nét liền như hai bản Outline (đáy rụt được mà đầu vẫn tròn), chỉ thanh tiêu đề là mảng đặc.
  to: "M2.3333 6.3333C2.3333 4.8667 3.5267 3.6667 5 3.6667H19C20.4733 3.6667 21.6667 4.8667 21.6667 6.3333V10.6667H2.3333Z",
  long: "M1.3333 9.3333H22.6667V17.6667C22.6667 19.6933 21.0267 21.3333 19 21.3333H5C2.9733 21.3333 1.3333 19.6933 1.3333 17.6667Z",
  // Góc cửa sổ vốn hở để chỗ cho kính nên luôn hở như hai bản Outline; khoảng hở thứ hai đi theo kính.
  ho: den("khung", "M18.6667 12.8267a5.84 5.84 0 1 0 0 11.68a5.84 5.84 0 1 0 0-11.68") + den("kinh", "M18.6667 12.6667a6 6 0 1 0 0 12a6 6 0 1 0 0-12") + netDen("kinh", CAN, 6),
}, (c, s) => (s === "fill" ? net("khung", VIEN) : "") + (s === "fill-duo" ? "" : net("day", DAY)) + kinh(c, s));
export default {
  y: "Kính lúp lùi ra góc rồi lia ngang vào lòng cửa sổ, lướt sát dưới thanh tiêu đề, vòng xuống quét ngược về, cửa sổ hé lên nhường lối, đáy cửa sổ rụt lại rồi chạy ra theo sau kính, hai chấm nháy lần lượt",
  spec: spec(DUR, {
    kinh: { ...lia, r: "140O -8, 330G 11, 535G -1.5, 575L -1.5, 710G 0", s: "140O .9, 290G 1, 575G 1, 690G .95, 820G 1" },
    khung: { o: G.join(" "), ...KHUNG },
    day: khung(DUR, "12 12", "khung", rut),
    ...chamNhay(300, 390),
  }, { tron: true }),
  ve,
};
