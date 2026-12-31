import { spec } from "./_dung.mjs";
import { cuaSo, chamNhay } from "./window-download.mjs";
import { veLai, hoLai, quayLai } from "./file-refresh.mjs";
const DUR = 880, T = 545, X = 18, Y = 19.3333, QUAY = quayLai(DUR, X, Y, T);
// Lúc đầu mũi tên quét qua phía cạnh đáy cửa sổ thì cả dấu né sang phải một chút, giữ khe với đầu nét của khung.
const ne = (v) => v.replace(/([\d.]+)L (-?[\d.]+)/g, (_, t, x) => `${t}L ${(+x + (Math.abs(t - 395) < 115 ? 0.6667 * Math.cos(((t - 395) / 230) * Math.PI) ** 2 : 0)).toFixed(4)}`);
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, cuốn cửa sổ nhấc góc phải lên, mũi tên khớp lại thì cửa sổ rơi xuống lún nhẹ, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    lai: { ...QUAY, tx: ne(QUAY.tx) },
    khung: { o: "2.3333 20.3333", r: `205L 0, 420S -3.4, ${T + 15}L -3.8, 700G .8, 830G 0`, ty: `${T + 15}L 0, 700G .6, 830G 0` },
    ...chamNhay(300, 385),
  }, { tron: true }),
  ve: cuaSo({
    vien: "M21.6667 10.3333V6.3333C21.6667 4.8667 20.4733 3.6667 19 3.6667H5C3.5267 3.6667 2.3333 4.8667 2.3333 6.3333V17.6667C2.3333 19.1333 3.5267 20.3333 5 20.3333H10.3985",
    to: "M10.4167 19.3333H5C4.0795 19.3333 3.3333 18.5872 3.3333 17.6667V10.6667H21.6667C22.2189 10.6667 22.6667 10.2189 22.6667 9.6667V6.3333C22.6667 4.3083 21.0251 2.6667 19 2.6667H5C2.9749 2.6667 1.3333 4.3083 1.3333 6.3333V17.6667C1.3333 19.6917 2.9749 21.3333 5 21.3333H10.4167C10.9687 21.3333 11.4167 20.8803 11.4167 20.3333C11.4167 19.7864 10.9687 19.3333 10.4167 19.3333Z",
    long: "M11.3335 19.3333C11.3335 15.6576 14.3244 12.6667 18.0001 12.6667C18.5365 12.6667 19.064 12.7293 19.5744 12.8529C20.1148 12.3255 20.8531 12 21.6668 12C22.0191 12 22.3524 12.0722 22.6668 12.1842V9.3333H1.3335V17.6667C1.3335 19.6915 2.9751 21.3333 5.0002 21.3333H11.6739C11.4722 20.6979 11.3335 20.0345 11.3335 19.3333Z",
    ho: hoLai(X, Y, "lai", 0.16),
  }, (c) => veLai(X, Y, c)),
};
