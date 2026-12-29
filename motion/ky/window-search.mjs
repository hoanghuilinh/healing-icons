import { spec, net, mang, den, track } from "./_dung.mjs";
import { cuaSo, chamNhay } from "./window-download.mjs";
import { khung, tai, netDen } from "./file.mjs";
const TREN = "M16.25 9.25745V4.75C16.25 3.65 15.355 2.75 14.25 2.75H3.75C2.645 2.75 1.75 3.65 1.75 4.75V13.25C1.75 14.35 2.645 15.25 3.75 15.25H", VIEN = TREN + "4.6", DAY = "M4 15.25H8.9008";
const KINH = "M14 16.25C15.2426 16.25 16.25 15.24 16.25 14C16.25 12.76 15.2426 11.75 14 11.75C12.7574 11.75 11.75 12.76 11.75 14C11.75 15.24 12.7574 16.25 14 16.25Z", CAN = "M15.59 15.59L17.25 17.25";
const KINHT = "M17.7803 16.7197L16.575 15.5146C16.8385 15.0683 17 14.5546 17 14C17 12.3457 15.6543 11 14 11C12.3457 11 11 12.3457 11 14C11 15.6543 12.3457 17 14 17C14.5547 17 15.0682 16.8384 15.5144 16.5752L16.7197 17.7803C16.8662 17.9268 17.0581 18 17.25 18C17.4419 18 17.6338 17.9268 17.7803 17.7803C18.0733 17.4873 18.0733 17.0126 17.7803 16.7197ZM12.5 14C12.5 13.1729 13.1729 12.5 14 12.5C14.8271 12.5 15.5 13.1729 15.5 14C15.5 14.4126 15.3324 14.7866 15.062 15.0581C14.7866 15.3325 14.4126 15.5 14.0001 15.5C13.173 15.5 12.5 14.8271 12.5 14Z";
const DUR = 940, T0 = 140, T1 = 575, XA = 4.2;
// Kính lia ngang trong lòng cửa sổ: đi sang trái sát dưới thanh tiêu đề, lượn xuống, quét ngược về sát đáy. Dấu chạm 18 nên lúc động giữ lùi vào 0,16.
const LUI = track("tx", "4L .16, 836L .16, 936L .15, 939L .03, 940L 0", DUR);
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, l = tai(LUI, t); return { tx: -XA * a - l, ty: -0.95 * a * (1 + Math.sin(2 * Math.PI * e)) - l }; };
const KHUNG = { tx: "205L 0, 385S -.4, 470L -.4, 660G .1, 800G 0", ty: "205L 0, 385S -.6, 470L -.6, 660G .12, 800G 0", r: "205L 0, 385S -2.6, 470L -2.6, 660G .5, 800G 0" }, [kx, ky, kr] = ["tx", "ty", "r"].map((k) => track(k, KHUNG[k], DUR));
// Đầu nét đáy cửa sổ rụt lại trước kính, luôn cách vành trên 1 đơn vị, rồi chạy ra theo sau khi kính về.
const G = [1.75, 8], NGAN = 8.9008 - 4;
const rut = (t) => { const { tx, ty } = tam(t), g = (-tai(kr, t) * Math.PI) / 180, x = 14 + tx - G[0] - tai(kx, t), y = 14 + ty - G[1] - tai(ky, t), cx = G[0] + x * Math.cos(g) - y * Math.sin(g), dy = 15.25 - G[1] - x * Math.sin(g) - y * Math.cos(g), h = 4.85 ** 2 - dy * dy; return { d: h > 0 ? Math.max(0, 8.9008 - cx + Math.sqrt(h)) / NGAN : 0 }; };
const lia = khung(DUR, "14 14", undefined, tam, [4, 836, 936, 939]);
delete lia.up;
const kinh = (c, s) => (/fill/.test(s) ? mang("kinh", KINHT, c) : net("kinh", KINH, c) + net("kinh", CAN, c));
const ve = cuaSo({
  vien: VIEN,
  // Bản Fill: viền là một nét liền như hai bản Outline (đáy rụt được mà đầu vẫn tròn), chỉ thanh tiêu đề là mảng đặc.
  to: "M1.75 4.75C1.75 3.65 2.645 2.75 3.75 2.75H14.25C15.355 2.75 16.25 3.65 16.25 4.75V8H1.75Z",
  long: "M1 7H17V13.25C17 14.77 15.77 16 14.25 16H3.75C2.23 16 1 14.77 1 13.25Z",
  // Góc cửa sổ vốn hở để chỗ cho kính nên luôn hở như hai bản Outline; khoảng hở thứ hai đi theo kính.
  ho: den("khung", "M14 9.62a4.38 4.38 0 1 0 0 8.76a4.38 4.38 0 1 0 0-8.76") + den("kinh", "M14 9.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9") + netDen("kinh", CAN, 4.5),
}, (c, s) => (s === "fill" ? net("khung", VIEN) : "") + (s === "fill-duo" ? "" : net("day", DAY)) + kinh(c, s));
export default {
  y: "Kính lúp lùi ra góc rồi lia ngang vào lòng cửa sổ, lướt sát dưới thanh tiêu đề, vòng xuống quét ngược về, cửa sổ hé lên nhường lối, đáy cửa sổ rụt lại rồi chạy ra theo sau kính, hai chấm nháy lần lượt",
  spec: spec(DUR, {
    kinh: { ...lia, r: "140O -8, 330G 11, 535G -1.5, 575L -1.5, 710G 0", s: "140O .9, 290G 1, 575G 1, 690G .95, 820G 1" },
    khung: { o: G.join(" "), ...KHUNG },
    day: khung(DUR, "9 9", "khung", rut),
    ...chamNhay(300, 390),
  }, { tron: true }),
  ve,
};
