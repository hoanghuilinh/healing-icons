import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { BANG, KEP, bangTo, bangDuo } from "./clipboard-user.mjs";
import { netDen } from "./file.mjs";
// Nền nhạt của Outline Duo: cả mặt bảng trừ lòng kẹp, lỗ đi theo kẹp nên kẹp nhấc hay nhấn đều không hở vệt trắng, không lộ dải nhạt.
const NEN = "M7 3.6667H17C18.4733 3.6667 19.6667 4.86 19.6667 6.3333V19C19.6667 20.4733 18.4733 21.6667 17 21.6667H7C5.5267 21.6667 4.3333 20.4733 4.3333 19V6.3333C4.3333 4.86 5.5267 3.6667 7 3.6667Z";
const nen = (lo) => khoet(den("kep", KEP) + lo, mang("bang", NEN, 2, 'opacity=".3"'), "n");
/** Bảng kẹp bốn style. vien: các bộ phận nét viền [[tên, đường nét], ...] (mặc định một nét liền "bang"); lo: phần khoét thêm khỏi bảng ở bản Fill; loNen: phần khoét thêm khỏi nền nhạt Outline Duo; giua(màu, style): hình vẽ trên bảng (Fill: màu 2). Bộ phận: "bang", "kep", "ho" (khe quanh kẹp ở Fill). */
export const veBang = ({ vien = [["bang", BANG]], lo = "", loNen = "", loFill = false } = {}, giua) => {
  const v = vien.map(([p, d]) => net(p, d)).join("");
  return {
    outline: v + net("kep", KEP, 2) + giua(2, "outline"),
    "outline-duo": nen(loNen) + v + net("kep", KEP) + giua(1, "outline-duo"),
    fill: bangTo(lo) + (loFill ? "" : giua(2, "fill")),
    "fill-duo": bangDuo("", giua(1, "fill-duo")),
  };
};
/** Kẹp nhấc, lắc theo bảng: ty, r là dãy mốc riêng; mo: các quãng [bắt đầu, hé hẳn, bắt đầu khép, khép hẳn] mà khe quanh kẹp ở Fill phải mở (khe rộng 1, đi cùng kẹp). */
export const boKep = ({ ty = "0L 0", r = "0L 0", mo = [] }) => {
  const m = (v) => mo.map(([a, b, c, d]) => `${a}L 1, ${b}L ${v}, ${c}L ${v}, ${d}L 1`).join(", ") || "0L 1";
  return { kep: { o: "12 3.6667", up: "bang", ty, r }, ho: { o: "12 3.6667", up: "bang", ty, r, sx: m(1.57), sy: m(2.05) } };
};
const DONG = ["M8.3333 11.6667H15.6667", "M8.3333 15.6667H15.6667"];
export default {
  y: "Kẹp nhấc lên, hai dòng chữ thụt ngắn, rồi kẹp bập xuống hai nhát, bảng lún bẹp theo từng nhát, mỗi nhát bắn ra một dòng chữ chạy vụt sang phải",
  spec: spec(900, {
    bang: { o: "12 22.6667", ty: "120O 1, 600L 1, 780G 0", sy: "190L 1, 245O .89, 350G 1, 435L 1, 495O .86, 640G 1.02, 770G 1" },
    ...boKep({ ty: "120O -1.3, 145L -1.3, 200F .9, 260L .9, 370G -1.3, 390L -1.3, 445F 1.1, 510L 1.1, 650G -.3, 770G 0", mo: [[0, 80, 165, 199], [280, 340, 410, 444]] }),
    d1: { o: "8.3333 11.6667", up: "bang", d: "140S .65, 200L .65, 350O 0", sx: "200L 1, 350O 1.12, 395L 1.12, 520G 1" },
    d2: { o: "8.3333 15.6667", up: "bang", d: "140S .65, 445L .65, 595O 0", sx: "445L 1, 595O 1.12, 635L 1.12, 770G 1" },
  }, { tron: true }),
  ve: veBang({ lo: netDen("d1", DONG[0]) + netDen("d2", DONG[1]), loFill: true }, (c) => net("d1", DONG[0], c) + net("d2", DONG[1], c)),
};
