import { spec, den } from "./_dung.mjs";
import { veCam, chan } from "./file-ban.mjs";
import { thuMuc, ghep } from "./folder-bolt.mjs";
const NEN = "M13.75 6.75C14.855 6.75 15.75 7.645 15.75 8.75V9.2373C15.5972 9.14887 15.4195 9.1597 15.2578 9.08594C14.5552 8.65189 13.8128 8.5 13 8.5C9.96251 8.5 7.5 10.9623 7.5 14C7.5 14.3777 7.53873 14.7464 7.61142 15.1027C7.63599 15.2232 7.43297 15.25 7.31005 15.25H4.25C3.145 15.25 2.25 14.355 2.25 13.25V8.75C2.25 7.645 3.145 6.75 4.25 6.75H13.75Z";
const HO = den("dau", "M13 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11") + den("truoc", "M13 8.65a5.35 5.35 0 1 0 0 10.7a5.35 5.35 0 1 0 0-10.7"), DUR = 860, T = 440;
export default {
  y: "Vạch cấm quay lùi lấy đà rồi quét nửa vòng, sập mạnh vào vị trí chặn làm vòng tròn giật lên, thư mục bị hích bật ngửa ra sau rồi rơi về chỗ",
  spec: spec(DUR, {
    // Vòng tròn chạm mép dưới 18 nên lúc động giữ lùi vào 0,12. Vòng giật thẳng lên, vì bên trái sát đầu nét đáy của thư mục.
    dau: { o: "13 14", s: `145O .88, 170L .88, ${T}G 1, 505O 1.08, 640G .97, 760G 1`, tx: `${T}L 0, 505O -.2, 640G 0`, ty: `145O -.12, ${T}L -.12, 505O -.95, 640G -.12, ${DUR - 1.4}L -.12, ${DUR - 0.7}L 0` },
    vach: { ...chan(DUR, 13, 14, T), deu: 180 },
    than: { o: "2.25 16", r: `${T}L 0, 540O -4.5, 680G .7, 800G 0` },
    lung: { o: "9 9", up: "than", sy: `${T}L 1, 550O 1.08, 690G .99, 800G 1` },
    truoc: { o: "9 16", up: "than" },
  }, { tron: true }),
  ve: ghep(thuMuc({ y: 8.516, x: 6.8766, nen: NEN, ho: HO }), (c) => veCam(13, 14, c)),
};
