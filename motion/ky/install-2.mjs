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
  y: "Mũi tên rút lên, hai cánh móc vào mép trên nhấc bổng cả màn hình khỏi cổ chân, màn đung đưa dưới móc, rồi thả lao xuống, màn rơi theo chìm ngập cổ chân tới sát đế, đế bẹt ra, rồi màn nổi trồi lên và đứng yên",
  ...mocKeo(920, {
    mui: "118S -3.1, 200S -4.6, 226L -4.6, 343F 2, 410O 2.1, 445L 2.1, 615S -.6, 780S 0", duoi: "3L .15, 8L .2, 118S .25, 230L .25, 348F 2.2, 418O 2.6, 445L 2.6, 615S .25, 780S .14, 915L .14",
  }, { ty: "110L 0, 200S -1.5, 234L -1.5, 370F 1.1, 445L 1.1, 615S -.6, 780S 0", r: "110L 0, 195S 3.6, 285S -3.2, 370S 0" },
  { sx: "360L 1, 428O 1.2, 458L 1.2, 620S .96, 760G 1", sy: "360L 1, 428O .85, 458L .85, 620S 1" }),
};
