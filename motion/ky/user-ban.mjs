import { spec, den } from "./_dung.mjs";
import { veCam, chan } from "./file-ban.mjs";
import { nguoi } from "./user-alert.mjs";
const DUR = 860, T = 440;
// Dấu sát mép 18 nên lúc động giữ lùi vào 0,12, 100 ms cuối thả dần còn 0,1.
const lui = (gi) => `145O -.12, ${T}L -.12, ${gi}, 760G -.12, 858.6G -.1, 859.3L 0`;
export default {
  y: "Vạch cấm quay lùi lấy đà rồi quét nửa vòng, sập mạnh vào vị trí chặn làm vòng tròn giật lên, người bị chặn đẩy lùi một bước, đầu chúi tới rồi mới bật theo sau",
  spec: spec(DUR, {
    dau: { o: "14 14", s: `145O .88, 170L .88, ${T}G 1, 505O 1.08, 640G .97, 760G 1`, tx: lui("505O -.78, 640G -.05"), ty: lui("505O -.7, 640G -.12") },
    vach: { ...chan(DUR, 14, 14, T), deu: 180 },
    // Bị đẩy ở ngang ngực: chân lùi trước, đầu còn chúi tới, rồi quật ngược ra sau.
    than: { o: "9 17", tx: `${T}L 0, 520O -1.7, 570L -1.7, 700G .15, 810G 0`, r: `${T}L 0, 490O 2, 580G -4.5, 610L -4.5, 730G .9, 830G 0` },
    vai: { o: "9 17", up: "than" },
    mat: { o: "9 4.5", up: "than", tx: `${T}L 0, 490O .3, 595G -.7, 620L -.7, 745G .1, 840G 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M9.39809 9.78609C9.26469 9.77629 9.13599 9.75049 8.99999 9.75049C6.44899 9.75049 4.26099 11.2805 3.29099 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5154C5.27439 15.8428 6.61518 16.1223 8.15878 16.2046", ho: den("dau", "M14 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11") }, (c) => veCam(14, 14, c)),
};
