import { spec, net } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { matDongHo } from "./clock-minus.mjs";
import { deu, quay } from "./circle-dashed-clock.mjs";
const CONG = "M18.3333 15V21.6667M21.6667 18.3333H15", muot = (u) => u * u * (3 - 2 * u);
const DUR = 990, T = 275, KIM = quay([[0, 0], [T, 0, muot], [695, 368, (u) => deu(u, 0.27)], [835, 360, muot]]);
const DAY = `${T}L 0, 440S -1.2533, 535L -1.2533, 700G .16, 850G 0`, XOAY = "140O -26, 180L -26, 450G 95, 610G 88.5, 750G 90", TO = "140O .84, 180L .84, 295S .95, 375S 1.17, 445S .98, 600G .98, 740G 1";
// Ba bản có khoảng hở: kim phút đi ngang dấu cộng thì ngắn lại vừa đủ để còn cách khoảng hở của dấu 0,6 (bản Outline kim giữ nguyên dài).
const [D, X, S] = [DAY, XOAY, TO].map((k) => doc(k, DUR)), rad = Math.PI / 180;
const thu = (t) => {
  const g = KIM(t) * rad, o = 12 + D(t), k = S(t), x0 = X(t) * rad, xa = (r) => Math.min(...[0, 90].map((h) => {
    const dx = o + r * Math.sin(g) - 18.3333, dy = o - r * Math.cos(g) - 18.3333, c = Math.cos(x0 + h * rad), s = Math.sin(x0 + h * rad), u = dx * c + dy * s, v = Math.max(0, Math.abs(u) - 3.3333 * k);
    return Math.hypot(v, dy * c - dx * s);
  }));
  let r = 5.6667; while (r > 3.2 && xa(r) < 1 + 3 * k + 0.8) r -= 0.0133;
  return 1 - r / 5.6667;
};
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi bật to xoay một phần tư vòng, đẩy mặt đồng hồ dạt lên và lên dây cho kim phút chạy tới trọn một vòng, kim giờ nhích một nấc theo",
  spec: spec(DUR, {
    dau: { o: "18.3333 18.3333", deu: 90, r: XOAY, s: TO },
    vo: { o: "12 12", tx: DAY, ty: DAY },
    phut: khung(DUR, "12 12", "vo", (t) => ({ r: KIM(t) })), phutTo: khung(DUR, "12 12", "vo", (t) => ({ r: KIM(t), d: thu(t) })),
    gio: { o: "12 12", up: "vo", r: `${T}L 0, 435S -30, 525L -30, 715S 6, 855G 0` },
  }, { tron: true }),
  ve: matDongHo({
    vien: "M21.6275 12.7777C21.6481 12.5203 21.6667 12.2624 21.6667 12C21.6667 6.6611 17.3387 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6611 2.3333 12C2.3333 17.3389 6.6613 21.6667 12 21.6667C12.2627 21.6667 12.5204 21.6481 12.7775 21.6276",
    // Nền chỉ cắt một dây cung nối hai đầu vỏ (nằm khuất trong khoảng hở); chỗ khuyết do khoảng hở đi theo dấu khoét ra, nên mặt đồng hồ dạt đi mà kim vẫn cách khoảng hở.
    nen: "M21.6275 12.7777C21.6481 12.5203 21.6667 12.2624 21.6667 12C21.6667 6.6611 17.3387 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6611 2.3333 12C2.3333 17.3389 6.6613 21.6667 12 21.6667C12.2627 21.6667 12.5204 21.6481 12.7775 21.6276Z",
    ho: netDen("dau", CONG, 6), phutTo: "phutTo",
  }, (c) => net("dau", CONG, c)),
};
