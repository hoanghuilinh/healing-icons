import { spec, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { veCaiDat } from "./install.mjs";
// Tên đi từ trên qua khe hở của mép màn. Hai cánh rộng hơn khe nên khi rút lên thì móc vào hai mép: sức nâng màn là thật.
const NEN = "M2.3333 6.6667C2.3333 5.1933 3.5267 4 5 4H19C20.4733 4 21.6667 5.1933 21.6667 6.6667V14.3333C21.6667 15.8067 20.4733 17 19 17H5C3.5267 17 2.3333 15.8067 2.3333 14.3333Z";
const Y = 12.3333, L = 11.3333, DAI = 12;
/** ten: { mui, duoi, cup }; man: { ty, r }: màn đu quanh chỗ móc, tên nghiêng theo; de: chân đế; cot: cổ chân nhấc theo đế. */
export const mocKeo = (dur, ten, man, de, goc = "12 1") => {
  const f = (k, M) => (M[k] ? doc("tx", M[k], dur) : () => 0), mui = f("mui", ten), duoi = f("duoi", ten), cup = f("cup", ten), r = f("r", man), op = yenDong(dur), v = (x) => ({ r: r(x) }), them = [1, 2, dur - 3, dur - 2];
  const canh = (h) => khung(dur, `12 ${Y}`, "ten", (t) => ({ ty: mui(t), r: h * cup(t) }));
  return {
    spec: spec(dur, { man: { o: goc, ...man }, de: { o: "12 20.3333", ...de }, cot: { o: "12 20.3333", ...(de.ty ? { ty: de.ty } : {}) }, ...nhe({
      ten: khung(dur, goc, undefined, v), ca: canh(1), cb: canh(-1), cany: { o: `12 ${Y}`, up: "ten", op: op.yen },
      can: { ...khung(dur, `12 ${Y}`, "ten", (t) => ({ ty: mui(t), d: (1 - (L + mui(t) - duoi(t)) / (L + DAI)) / 1.01 }), them), op: op.dong },
    }) }, { tron: true }),
    ve: veCaiDat((k, ve) => ve("ca", `M12 ${Y}L15.3333 9`) + ve("cb", `M12 ${Y}L8.6667 9`) + ve("cany", `M12 ${Y}V1`) + ve("can", `M12 ${Y}V${1 - DAI}`, AN), NEN),
  };
};
export default {
  y: "Mũi tên rút lên, hai cánh móc vào hai mép khe nhấc bổng cả màn hình khỏi cổ chân, rồi thả lao xuống, màn rơi theo chìm ngập cổ chân tới sát đế, đế bẹt ra, rồi màn nổi trồi lên và đứng yên",
  ...mocKeo(920, {
    mui: "120S -3.1, 205S -4.6, 240L -4.6, 355F 2, 420O 2.1, 455L 2.1, 620S -.6, 780S 0", duoi: "8L .12, 120S .25, 245L .25, 360F 2.2, 430O 2.6, 455L 2.6, 620S .25, 780S .14, 915L .14",
  }, { ty: "112L 0, 205S -1.5, 250L -1.5, 385F 1.1, 455L 1.1, 620S -.6, 780S 0" },
  { sx: "375L 1, 440O 1.2, 470L 1.2, 620S .96, 760G 1", sy: "375L 1, 440O .85, 470L .85, 620S 1" }),
};
