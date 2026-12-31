import { spec, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { cuaSo, chamNhay } from "./window-download.mjs";
const DUR = 960, T = 565, lui = (gi) => `95O -.16, 310G -.5333, ${T}L -.5333, ${gi}, 810G -.16, 958.6G -.1333, 959.3L 0`;
// Đồng hồ chạy y như file-clock và calendar-clock. Hình gốc Fill Duo đặt đồng hồ lệch trái 0,25 nên có bộ phận riêng (đuôi "d").
const S = `95O .9, 310G 1.06, ${T}L 1.06, 660O .93, 810G 1`, kim = (x, k) => ({ [`phut${k}`]: { o: `${x} 18.6667`, up: `dau${k}`, r: "95O -16, 585S 367, 760G 360" }, [`gio${k}`]: { o: `${x} 18.6667`, up: `dau${k}`, r: "95G -32, 585S 4, 760G 0" } });
const dia = (c, x, k) => khoet(netDen(`gio${k}`, `M${x} 18.6667l2.1588 .8867`) + netDen(`phut${k}`, `M${x} 18.6667V16.3333`), mang(`dau${k}`, `M${x} 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667`, c), "k");
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, kim giờ nhích theo, đúng lúc điểm giờ thì mặt đồng hồ giật, cửa sổ nảy thẳng lên rồi đáp xuống nhún nhẹ, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    dau: { o: "18.6667 18.6667", s: S, tx: lui("660O -.16"), ty: lui("660O -.16") }, ...kim(18.6667, ""),
    daud: { o: "18.3333 18.6667", s: S, tx: `95O 0, 310G -.2667, ${T}L -.2667, 660O 0`, ty: lui("660O -.16") }, ...kim(18.3333, "d"),
    khung: { o: "12 20.3333", ty: `${T}L 0, 655O -1.6, 675L -1.6, 800G .4, 905G 0` },
    ...chamNhay(T + 5, T + 85),
  }, { tron: true }),
  // Lòng cửa sổ Fill Duo vẽ đủ, luồn dưới thanh tiêu đề 0,8 để lúc nghiêng không hở sọc; khoảng hở khoét đúng 1,5 quanh dấu và đi theo dấu.
  ve: cuaSo({
    vien: "M21.6667 10.3333V6.3333C21.6667 4.8667 20.4733 3.6667 19 3.6667H5C3.5267 3.6667 2.3333 4.8667 2.3333 6.3333V17.6667C2.3333 19.1333 3.5267 20.3333 5 20.3333H10.5021",
    to: "M10.5 19.3333H5C4.0795 19.3333 3.3333 18.5872 3.3333 17.6667V10.6667H21.6667C22.2189 10.6667 22.6667 10.2189 22.6667 9.6667V6.3333C22.6667 4.3083 21.0251 2.6667 19 2.6667H5C2.9749 2.6667 1.3333 4.3083 1.3333 6.3333V17.6667C1.3333 19.6917 2.9749 21.3333 5 21.3333H10.5C11.052 21.3333 11.5 20.8803 11.5 20.3333C11.5 19.7864 11.052 19.3333 10.5 19.3333Z",
    long: "M1.3335 8.2667H22.6668V16.6667C22.6668 19.3333 20.6667 21.3333 18 21.3333H5.0001C2.9752 21.3333 1.3335 19.6915 1.3335 17.6667Z",
    ho: den("daud", "M18.3333 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667"),
  }, (c, s) => (s === "fill-duo" ? dia(c, 18.3333, "d") : dia(c, 18.6667, ""))),
};
