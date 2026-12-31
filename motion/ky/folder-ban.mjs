import { spec, den } from "./_dung.mjs";
import { veCam, chan } from "./file-ban.mjs";
import { thuMuc, ghep } from "./folder-bolt.mjs";
const NEN = "M18.3333 9C19.8067 9 21 10.1933 21 11.6667V12.3164C20.7963 12.1985 20.5593 12.2129 20.3437 12.1146C19.4069 11.5359 18.4171 11.3333 17.3333 11.3333C13.2833 11.3333 10 14.6164 10 18.6667C10 19.1703 10.0516 19.6619 10.1486 20.1369C10.1813 20.2976 9.9106 20.3333 9.7467 20.3333H5.6667C4.1933 20.3333 3 19.14 3 17.6667V11.6667C3 10.1933 4.1933 9 5.6667 9H18.3333Z";
const HO = den("dau", "M17.3333 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667") + den("truoc", "M17.3333 11.5333a7.1333 7.1333 0 1 0 0 14.2667a7.1333 7.1333 0 1 0 0-14.2667"), DUR = 860, T = 440;
export default {
  y: "Vạch cấm quay lùi lấy đà rồi quét nửa vòng, sập mạnh vào vị trí chặn làm vòng tròn giật lên, thư mục bị hích bật ngửa ra sau rồi rơi về chỗ",
  spec: spec(DUR, {
    // Vòng tròn chạm mép dưới 24 nên lúc động giữ lùi vào 0,12. Vòng giật thẳng lên, vì bên trái sát đầu nét đáy của thư mục.
    dau: { o: "17.3333 18.6667", s: `145O .88, 170L .88, ${T}G 1, 505O 1.08, 640G .97, 760G 1`, tx: `${T}L 0, 505O -.2667, 640G 0`, ty: `145O -.16, ${T}L -.16, 505O -1.2667, 640G -.16, ${DUR - 1.4}L -.16, ${DUR - 0.7}L 0` },
    vach: { ...chan(DUR, 17.3333, 18.6667, T), deu: 180 },
    than: { o: "3 21.3333", r: `${T}L 0, 540O -4.5, 680G .7, 800G 0` },
    lung: { o: "12 12", up: "than", sy: `${T}L 1, 550O 1.08, 690G .99, 800G 1` },
    truoc: { o: "12 21.3333", up: "than" },
  }, { tron: true }),
  ve: ghep(thuMuc({ y: 11.3547, x: 9.1688, nen: NEN, ho: HO }), (c) => veCam(17.3333, 18.6667, c)),
};
