import { spec } from "./_dung.mjs";
import { cuaSo, chamNhay } from "./window-download.mjs";
import { veLai, hoLai, quayLai } from "./file-refresh.mjs";
const DUR = 880, T = 545, X = 13.5, Y = 14.5, QUAY = quayLai(DUR, X, Y, T);
// Lúc đầu mũi tên quét qua phía cạnh đáy cửa sổ thì cả dấu né sang phải một chút, giữ khe với đầu nét của khung.
const ne = (v) => v.replace(/([\d.]+)L (-?[\d.]+)/g, (_, t, x) => `${t}L ${(+x + (Math.abs(t - 395) < 115 ? 0.5 * Math.cos(((t - 395) / 230) * Math.PI) ** 2 : 0)).toFixed(4)}`);
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, cuốn cửa sổ nhấc góc phải lên, mũi tên khớp lại thì cửa sổ rơi xuống lún nhẹ, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    lai: { ...QUAY, tx: ne(QUAY.tx) },
    khung: { o: "1.75 15.25", r: `205L 0, 420S -3.4, ${T + 15}L -3.8, 700G .8, 830G 0`, ty: `${T + 15}L 0, 700G .45, 830G 0` },
    ...chamNhay(300, 385),
  }, { tron: true }),
  ve: cuaSo({
    vien: "M16.25 7.75V4.75C16.25 3.65 15.355 2.75 14.25 2.75H3.75C2.645 2.75 1.75 3.65 1.75 4.75V13.25C1.75 14.35 2.645 15.25 3.75 15.25H7.79889",
    to: "M7.8125 14.5H3.75C3.0596 14.5 2.5 13.9404 2.5 13.25V8H16.25C16.6642 8 17 7.6642 17 7.25V4.75C17 3.2312 15.7688 2 14.25 2H3.75C2.2312 2 1 3.2312 1 4.75V13.25C1 14.7688 2.2312 16 3.75 16H7.8125C8.2265 16 8.5625 15.6602 8.5625 15.25C8.5625 14.8398 8.2265 14.5 7.8125 14.5Z",
    long: "M8.50012 14.5C8.50012 11.7432 10.7433 9.5 13.5001 9.5C13.9024 9.5 14.298 9.54695 14.6808 9.63965C15.0861 9.24415 15.6398 9 16.2501 9C16.5143 9 16.7643 9.05418 17.0001 9.13818V7H1.00012V13.25C1.00012 14.7686 2.23132 16 3.75012 16H8.75543C8.60413 15.5234 8.50012 15.0259 8.50012 14.5Z",
    ho: hoLai(X, Y, "lai", 0.12),
  }, (c) => veLai(X, Y, c)),
};
