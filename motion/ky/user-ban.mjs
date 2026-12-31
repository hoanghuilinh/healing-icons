import { spec, den } from "./_dung.mjs";
import { veCam, chan } from "./file-ban.mjs";
import { nguoi } from "./user-alert.mjs";
const DUR = 860, T = 440;
// Dấu sát mép 24 nên lúc động giữ lùi vào 0,12, 100 ms cuối thả dần còn 0,1.
const lui = (gi) => `145O -.16, ${T}L -.16, ${gi}, 760G -.16, 858.6G -.1333, 859.3L 0`;
export default {
  y: "Vạch cấm quay lùi lấy đà rồi quét nửa vòng, sập mạnh vào vị trí chặn làm vòng tròn giật lên, người bị chặn đẩy lùi một bước, đầu chúi tới rồi mới bật theo sau",
  spec: spec(DUR, {
    dau: { o: "18.6667 18.6667", s: `145O .88, 170L .88, ${T}G 1, 505O 1.08, 640G .97, 760G 1`, tx: lui("505O -1.04, 640G -.0667"), ty: lui("505O -.9333, 640G -.16") },
    vach: { ...chan(DUR, 18.6667, 18.6667, T), deu: 180 },
    // Bị đẩy ở ngang ngực: chân lùi trước, đầu còn chúi tới, rồi quật ngược ra sau.
    than: { o: "12 22.6667", tx: `${T}L 0, 520O -2.2667, 570L -2.2667, 700G .2, 810G 0`, r: `${T}L 0, 490O 2, 580G -4.5, 610L -4.5, 730G .9, 830G 0` },
    vai: { o: "12 22.6667", up: "than" },
    mat: { o: "12 6", up: "than", tx: `${T}L 0, 490O .4, 595G -.9333, 620L -.9333, 745G .1333, 840G 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M12.5308 13.0481C12.3529 13.0351 12.1813 13.0007 12 13.0007C8.5987 13.0007 5.6813 15.0407 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6872C7.0325 21.1237 8.8202 21.4964 10.8784 21.6061", ho: den("dau", "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667") }, (c) => veCam(18.6667, 18.6667, c)),
};
