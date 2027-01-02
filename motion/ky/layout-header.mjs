import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { PHIA, veHaiKhoang } from "./layout-footer.mjs";
const H = PHIA.tren;
/** Nắp nồi. vong: mốc nắp vồng giữa; nap: mốc dời, xoay của nắp; noi: mốc của nồi. */
export const napSoi = (dur, { vong, nap, noi }) => {
  const V = doc("tx", vong, dur), P = dangNe(dur, "k", (t) => [V(t)], [0.3], { up: "nap", o: "12 7", tranh: Object.values(nap).filter((m) => m.includes("L") || m.includes("S")) });
  return { spec: spec(dur, { nap: { o: "12 7", ...nap }, vo: { o: "12 20.3333", ...noi }, ...P.bp }, { tron: true }), ve: veHaiKhoang(H, { P, dang: ([cong]) => ({ cong }) }) };
};
export default {
  y: "Nắp nồi sôi: nắp trĩu xuống nén hơi, phì một hơi đội kênh bên phải, rơi lại, hơi thứ hai mạnh hơn làm cả nắp vồng cao giữa và bật khỏi miệng nồi, rồi nắp sập phẳng xuống làm nồi lún",
  ...napSoi(940, {
    vong: "140S -.6, 250O 1.2, 345S 0, 490O 2.7, 555L 2.7, 645F -.6, 760S .3, 850S 0",
    nap: { ty: "140S 1.9, 250O .6, 345F 2, 490O .2, 555L .2, 645F 2.2, 680L 2.2, 860S 0", r: "150L 0, 250O -5.5, 345F 0, 365L 0, 480O 3, 560S -1.5, 645F 0" },
    noi: { ty: "140S 1.6, 645L 1.6, 685O 2.3, 860S 0" },
  }),
};
