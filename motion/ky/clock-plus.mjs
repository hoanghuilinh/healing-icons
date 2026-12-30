import { spec, net } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { matDongHo } from "./clock-minus.mjs";
import { deu, quay } from "./circle-dashed-clock.mjs";
const CONG = "M13.75 11.25V16.25M16.25 13.75H11.25", muot = (u) => u * u * (3 - 2 * u);
const DUR = 990, T = 275, KIM = quay([[0, 0], [T, 0, muot], [695, 368, (u) => deu(u, 0.27)], [835, 360, muot]]);
const DAY = `${T}L 0, 440S -.94, 535L -.94, 700G .12, 850G 0`, XOAY = "140O -26, 180L -26, 450G 95, 610G 88.5, 750G 90", TO = "140O .84, 180L .84, 295S .95, 375S 1.17, 445S .98, 600G .98, 740G 1";
// Bản Fill: rãnh kim phút đi ngang dấu cộng thì ngắn lại vừa đủ để còn cách khoảng hở của dấu 0,6 (các bản kia kim giữ nguyên dài).
const [D, X, S] = [DAY, XOAY, TO].map((k) => doc(k, DUR)), rad = Math.PI / 180;
const thu = (t) => {
  const g = KIM(t) * rad, o = 9 + D(t), k = S(t), x0 = X(t) * rad, xa = (r) => Math.min(...[0, 90].map((h) => {
    const dx = o + r * Math.sin(g) - 13.75, dy = o - r * Math.cos(g) - 13.75, c = Math.cos(x0 + h * rad), s = Math.sin(x0 + h * rad), u = dx * c + dy * s, v = Math.max(0, Math.abs(u) - 2.5 * k);
    return Math.hypot(v, dy * c - dx * s);
  }));
  let r = 4.25; while (r > 2.4 && xa(r) < 0.75 + 2.25 * k + 0.6) r -= 0.01;
  return 1 - r / 4.25;
};
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi bật to xoay một phần tư vòng, đẩy mặt đồng hồ dạt lên và lên dây cho kim phút chạy tới trọn một vòng, kim giờ nhích một nấc theo",
  spec: spec(DUR, {
    dau: { o: "13.75 13.75", deu: 90, r: XOAY, s: TO },
    vo: { o: "9 9", tx: DAY, ty: DAY },
    phut: khung(DUR, "9 9", "vo", (t) => ({ r: KIM(t) })), phutTo: khung(DUR, "9 9", "vo", (t) => ({ r: KIM(t), d: thu(t) })),
    gio: { o: "9 9", up: "vo", r: `${T}L 0, 435S -30, 525L -30, 715S 6, 855G 0` },
  }, { tron: true }),
  ve: matDongHo({
    vien: "M16.2206 9.5833C16.2361 9.3902 16.25 9.1968 16.25 9C16.25 4.9958 13.004 1.75 9 1.75C4.996 1.75 1.75 4.9958 1.75 9C1.75 13.0042 4.996 16.25 9 16.25C9.197 16.25 9.3903 16.2361 9.5831 16.2207",
    nen: "M9 13.75C9 12.5093 10.0093 11.5 11.25 11.5H11.5V11.25C11.5 10.0093 12.5093 9 13.75 9C14.5241 9 15.2032 9.39432 15.6051 9.99204C16.3777 9.99204 16.25 9.47282 16.25 9C16.25 4.9958 13.0041 1.75 9 1.75C4.9959 1.75 1.75 4.9958 1.75 9C1.75 13.0042 4.996 16.25 9 16.25C9.4582 16.25 9.98103 16.25 9.98103 15.5976C9.38945 15.1949 9 14.5193 9 13.75Z",
    ho: netDen("dau", CONG, 4.5), hoNen: netDen("dau", CONG, 4.2), phutTo: "phutTo",
  }, (c) => net("dau", CONG, c)),
};
