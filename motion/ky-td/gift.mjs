import { spec } from "./_td.mjs";
import goc from "../ky/gift.mjs";
const canh = { up: "nap", sy: "160O .82, 330G .7, 480G .84, 640G 1.2, 780G .92, 910G 1", sx: "160O 1.05, 330G 1.1, 640G .98, 780G 1.04, 910G 1" };
const goc2 = (d) => [[330, "G", -14], [500, "G", 4], [640, "G", 20], [810, "G", 0]].map(([t, e, v]) => `${t}${e} ${v * d}`).join();
export default {
  y: "Hộp quà nén xuống, nắp bật tung lên cao và nghiêng đi, nơ rạp rồi xoè, nắp rơi đậy sập lại làm hộp lún",
  spec: spec(960, {
    hop: { o: "12 22.6667", sy: "160O .8, 320O 1.05, 460G 1, 590L 1, 660O .82, 820G 1.02, 930G 1", sx: "160O 1.05, 320O .97, 460G 1, 590L 1, 660O 1.06, 820G 1" },
    nap: { o: "12 11", ty: "160O 2.3, 400O -6.6, 450G -6.4, 590F 0, 660O 2.1, 820G -.23, 930G 0", tx: "160G 0, 400O 1.2, 590F 0", r: "160G 0, 400O 13, 450G 12, 590F 0" },
    not: { o: "12 7", ...canh, r: goc2(1) },
    nop: { o: "12 7", ...canh, r: goc2(-1) },
  }, { tron: true }),
  ve: goc.ve,
};
