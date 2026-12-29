import { spec, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { cuaSo, chamNhay } from "./window-download.mjs";
const DUR = 960, T = 565, lui = (gi) => `95O -.12, 310G -.4, ${T}L -.4, ${gi}, 810G -.12, 958.6G -.1, 959.3L 0`;
// Đồng hồ chạy y như file-clock và calendar-clock. Hình gốc Fill Duo đặt đồng hồ lệch trái 0,25 nên có bộ phận riêng (đuôi "d").
const S = `95O .9, 310G 1.06, ${T}L 1.06, 660O .93, 810G 1`, kim = (x, k) => ({ [`phut${k}`]: { o: `${x} 14`, up: `dau${k}`, r: "95O -16, 585S 367, 760G 360" }, [`gio${k}`]: { o: `${x} 14`, up: `dau${k}`, r: "95G -32, 585S 4, 760G 0" } });
const dia = (c, x, k) => khoet(netDen(`gio${k}`, `M${x} 14l1.6191 .665`) + netDen(`phut${k}`, `M${x} 14V12.25`), mang(`dau${k}`, `M${x} 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8`, c), "k");
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, kim giờ nhích theo, đúng lúc điểm giờ thì mặt đồng hồ giật, cửa sổ nảy thẳng lên rồi đáp xuống nhún nhẹ, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    dau: { o: "14 14", s: S, tx: lui("660O -.12"), ty: lui("660O -.12") }, ...kim(14, ""),
    daud: { o: "13.75 14", s: S, tx: `95O 0, 310G -.2, ${T}L -.2, 660O 0`, ty: lui("660O -.12") }, ...kim(13.75, "d"),
    khung: { o: "9 15.25", ty: `${T}L 0, 655O -1.2, 675L -1.2, 800G .3, 905G 0` },
    ...chamNhay(T + 5, T + 85),
  }, { tron: true }),
  // Lòng cửa sổ Fill Duo vẽ đủ, luồn dưới thanh tiêu đề 0,8 để lúc nghiêng không hở sọc; khoảng hở khoét đúng 1,5 quanh dấu và đi theo dấu.
  ve: cuaSo({
    vien: "M16.25 7.75V4.75C16.25 3.65 15.355 2.75 14.25 2.75H3.75C2.645 2.75 1.75 3.65 1.75 4.75V13.25C1.75 14.35 2.645 15.25 3.75 15.25H7.8766",
    to: "M7.875 14.5H3.75C3.0596 14.5 2.5 13.9404 2.5 13.25V8H16.25C16.6642 8 17 7.6642 17 7.25V4.75C17 3.2312 15.7688 2 14.25 2H3.75C2.2312 2 1 3.2312 1 4.75V13.25C1 14.7688 2.2312 16 3.75 16H7.875C8.289 16 8.625 15.6602 8.625 15.25C8.625 14.8398 8.289 14.5 7.875 14.5Z",
    long: "M1.00009 6.2H17.0001V12.5C17.0001 14.5 15.5 16 13.5 16H3.75009C2.23139 16 1.00009 14.7686 1.00009 13.25Z",
    ho: den("daud", "M13.75 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"),
  }, (c, s) => (s === "fill-duo" ? dia(c, 13.75, "d") : dia(c, 14, ""))),
};
