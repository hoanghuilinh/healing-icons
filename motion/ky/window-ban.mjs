import { spec, den } from "./_dung.mjs";
import { veCam, chan } from "./file-ban.mjs";
import { cuaSo, chamNhay } from "./window-download.mjs";
const DUR = 860, T = 440;
// Dấu sát mép 24 nên lúc động giữ lùi vào 0,12, 100 ms cuối thả dần còn 0,1.
const lui = (gi) => `145O -.16, ${T}L -.16, ${gi}, 760G -.16, 858.6G -.1333, 859.3L 0`;
export default {
  y: "Vạch cấm quay lùi lấy đà rồi quét nửa vòng, sập mạnh vào vị trí chặn làm vòng tròn giật lên, cửa sổ bị hích ở góc dưới văng hất quanh góc trên phải rồi rơi về, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    // Bên trái dấu là đầu nét đáy cửa sổ, bên trên là vạch tiêu đề, nên vòng giật ít hơn file-ban.
    dau: { o: "18.6667 18.6667", s: `145O .88, 170L .88, ${T}G 1, 505O 1.06, 640G .97, 760G 1`, tx: lui("505O -.7333, 640G -.0667"), ty: lui("505O -.6, 640G -.16") },
    vach: { ...chan(DUR, 18.6667, 18.6667, T), deu: 180 },
    khung: { o: "22.6667 2.6667", r: `${T}L 0, 540O 3.3, 565L 3.3, 700G -.7, 820G 0` },
    ...chamNhay(T + 5, T + 85),
  }, { tron: true }),
  // Lòng cửa sổ Fill Duo vẽ đủ, luồn dưới thanh tiêu đề 0,8 để lúc nghiêng không hở sọc; khoảng hở khoét đúng 1,5 quanh dấu và đi theo dấu.
  ve: cuaSo({
    vien: "M21.6667 10.3333V6.3333C21.6667 4.8667 20.4733 3.6667 19 3.6667H5C3.5267 3.6667 2.3333 4.8667 2.3333 6.3333V17.6667C2.3333 19.1333 3.5267 20.3333 5 20.3333H10.5021",
    to: "M10.5208 19.3333H5C4.0795 19.3333 3.3333 18.5872 3.3333 17.6667V10.6667H21.6667C22.2189 10.6667 22.6667 10.2189 22.6667 9.6667V6.3333C22.6667 4.3083 21.0251 2.6667 19 2.6667H5C2.9749 2.6667 1.3333 4.3083 1.3333 6.3333V17.6667C1.3333 19.6917 2.9749 21.3333 5 21.3333H10.5208C11.0728 21.3333 11.5208 20.8803 11.5208 20.3333C11.5208 19.7864 11.0728 19.3333 10.5208 19.3333Z",
    long: "M1.3335 8.2667H22.6668V16.6667C22.6668 19.3333 20.6667 21.3333 18 21.3333H5.0002C2.978 21.3333 1.3335 19.6888 1.3335 17.6667Z",
    ho: den("dau", "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667"),
  }, (c) => veCam(18.6667, 18.6667, c)),
};
