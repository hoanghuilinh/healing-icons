import { spec, den } from "./_dung.mjs";
import { veCam, chan } from "./file-ban.mjs";
import { cuaSo, chamNhay } from "./window-download.mjs";
const DUR = 860, T = 440;
// Dấu sát mép 18 nên lúc động giữ lùi vào 0,12, 100 ms cuối thả dần còn 0,1.
const lui = (gi) => `145O -.12, ${T}L -.12, ${gi}, 760G -.12, 858.6G -.1, 859.3L 0`;
export default {
  y: "Vạch cấm quay lùi lấy đà rồi quét nửa vòng, sập mạnh vào vị trí chặn làm vòng tròn giật lên, cửa sổ bị hích ở góc dưới văng hất quanh góc trên phải rồi rơi về, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    // Bên trái dấu là đầu nét đáy cửa sổ, bên trên là vạch tiêu đề, nên vòng giật ít hơn file-ban.
    dau: { o: "14 14", s: `145O .88, 170L .88, ${T}G 1, 505O 1.06, 640G .97, 760G 1`, tx: lui("505O -.55, 640G -.05"), ty: lui("505O -.45, 640G -.12") },
    vach: { ...chan(DUR, 14, 14, T), deu: 180 },
    khung: { o: "17 2", r: `${T}L 0, 540O 3.3, 565L 3.3, 700G -.7, 820G 0` },
    ...chamNhay(T + 5, T + 85),
  }, { tron: true }),
  // Lòng cửa sổ Fill Duo vẽ đủ, luồn dưới thanh tiêu đề 0,8 để lúc nghiêng không hở sọc; khoảng hở khoét đúng 1,5 quanh dấu và đi theo dấu.
  ve: cuaSo({
    vien: "M16.25 7.75V4.75C16.25 3.65 15.355 2.75 14.25 2.75H3.75C2.645 2.75 1.75 3.65 1.75 4.75V13.25C1.75 14.35 2.645 15.25 3.75 15.25H7.8766",
    to: "M7.89059 14.5H3.75C3.0596 14.5 2.5 13.9404 2.5 13.25V8H16.25C16.6642 8 17 7.6642 17 7.25V4.75C17 3.2312 15.7688 2 14.25 2H3.75C2.2312 2 1 3.2312 1 4.75V13.25C1 14.7688 2.2312 16 3.75 16H7.89059C8.30459 16 8.64059 15.6602 8.64059 15.25C8.64059 14.8398 8.30459 14.5 7.89059 14.5Z",
    long: "M1.00012 6.2H17.0001V12.5C17.0001 14.5 15.5 16 13.5 16H3.75012C2.23352 16 1.00012 14.7666 1.00012 13.25Z",
    ho: den("dau", "M14 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"),
  }, (c) => veCam(14, 14, c)),
};
