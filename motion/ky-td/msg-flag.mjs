import { spec } from "./_td.mjs";
import goc, { camCo } from "../ky/msg-flag.mjs";
const DUR = 980;
export default {
  y: "Lá cờ nhổ bật khỏi mặt đất, tung lên cao ngả ra sau, vải rủ xuống, rồi cắm phập ngập sâu một phát, bong bóng bẹp dí vì chấn động rồi vồng cao lên, cán rung và vải phất mạnh, cờ được nhích lên đúng chỗ",
  spec: spec(DUR, camCo(DUR, {
    co: { ty: "245S -8.2, 315L -8.2, 420F 1.5, 540L 1.5, 720G -.2, 840G 0", tx: "245S 1.9, 315L 1.9, 420F 0", r: "245S 13, 315L 13, 420F 0, 495O -10, 615G 4, 750G -2, 880G 0" },
    a: "130S 13, 245S 7, 315L 7, 405S -11, 420L -11, 520S 16, 640G -11, 790G 4, 930G 0",
    b: "130S 25, 245S 16, 315L 16, 405S -22, 420L -22, 535S 26, 670G -19, 820G 7, 950G 0",
    than: { sy: "245S 1.05, 315L 1.05, 420L 1.05, 510O .74, 545L .74, 700S 1.09, 840G .98, 950G 1", sx: "245S .97, 420L .97, 510O 1.12, 545L 1.12, 700S .94, 840G 1.01, 950G 1", tx: "245S -2.8, 315L -2.8, 420S -1.2, 510O -1.4, 545L -1.4, 720S 0" },
    dat: ["110L 0", "215S 1", "325L 1", "395S 0"], hep: [9, 17], khe: 1.7, v: 3.4,
  }), { tron: true }),
  ve: goc.ve,
};
