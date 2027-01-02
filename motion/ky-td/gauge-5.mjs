import { mayBan, veBan } from "../ky/gauge-5.mjs";
export default {
  y: "Máy bắn đá bản tự do: kim bị kéo hai nấc nằm rạp, cả máy chúi theo, buông thì quất ngược lên bắn vạch bay vút ra ngoài, vạch lộn nửa vòng trên không rồi rơi cắm về đúng chỗ, máy bị giật ngửa và lùi lại rồi chồm về",
  spec: mayBan(1050, {
    cung: { o: "5 21", r: "133.333S 2, 266.667S 5, 350L 5, 450O -11, 616.667S 2, 716.667L 2, 783.333O 4, 916.667S 0", tx: "266.667S 1, 350L 1, 450O -2.2, 650S -.4, 850S 0" },
    kim: "83.333S 18, 133.333L 18, 216.667O 39, 266.667L 40, 383.333S -43, 483.333O -18, 583.333S -33, 783.333G 6, 916.667S 0",
    vach: { tx: "341.667L 0, 483.333O 4.2, 616.667S 4.1, 733.333F -.7, 833.333O 0", ty: "341.667L 0, 483.333O -4.2, 616.667S -4.1, 733.333F .7, 833.333O 0", r: "400L 0, 633.333S -180", deu: 180 },
    rung: 383.333, r: 1.15,
  }),
  ve: veBan,
};
