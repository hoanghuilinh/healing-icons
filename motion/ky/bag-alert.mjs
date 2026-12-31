import { spec, net, mang, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { tuiXach } from "./bag-user.mjs";
// Dấu than nằm trong lòng túi, túi không khuyết: bản Fill dấu là lỗ, ba bản kia là hình.
const THAN = "M12 10.3333V13.6667", CHAM = "M12 18.6667a1.3333 1.3333 0 1 0 0-2.6667a1.3333 1.3333 0 0 0 0 2.6667Z", THAND = "M12 10.6667V14.3333", CHAMD = "M12 18.3333a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const KIN = "17.7587C19.3213 21.6667 20.5507 20.328 20.4147 18.7693Z", TUI = "M20.5407 8.6827C20.374 6.7733 18.806 5.3333 16.89 5.3333H7.1113C5.1953 5.3333 3.6247 6.7733 3.4593 8.6827L2.59 18.6827C2.5007 19.704 2.8473 20.7227 3.5393 21.4787C4.2313 22.2347 5.2167 22.668 6.242 22.668H17.758C18.7833 22.668 19.7687 22.2347 20.4607 21.4787C21.1527 20.7227 21.4993 19.704 21.41 18.6827L20.5407 8.6827Z";
const than = (ho) => tuiXach({
  mep: ["20.4147 18.7693", KIN], ho, to: TUI, toD: TUI,
  nen: "M7.112 6.3333H16.8893C18.272 6.3333 19.4267 7.3907 19.5453 8.7693L20.4147 18.7693C20.5507 20.328 19.3213 21.6667 17.7587 21.6667H6.2413C4.6773 21.6667 3.4493 20.3267 3.5853 18.7693L4.4547 8.7693C4.5747 7.3907 5.7293 6.3333 7.112 6.3333Z",
}, (c, s) => (s === "fill" ? "" : s === "fill-duo" ? net("dau", THAND, c) + mang("dau", CHAMD, c) : net("dau", THAN, c) + mang("dau", CHAM, c)));
const T = 300;
export default {
  y: "Dấu than rút lên miệng túi rồi gõ mạnh xuống đáy, túi bị nện võng đáy kéo quai căng, rồi giật đu sang hai bên quanh tay cầm và đứng yên",
  spec: spec(880, {
    dau: { o: "12 18.6667", up: "deo", ty: `150O -2.1333, 200L -2.1333, ${T}F .6667, 365L .6667, 500G 0`, s: `150O .84, 200L .84, ${T}F 1.07, 390L 1.07, 560G 1`, tx: `${T + 20}L 0, 435S -.4, 590G .2667, 760G 0` },
    deo: { o: "12 1", r: `${T}L 0, 420S 4.5, 575S -3, 720S .6, 830G 0`, ty: `${T}L 0, ${T + 30}L .1333, 720L .1333, 830G 0` },
    tui: { o: "12 6.3333", up: "deo", k: `${T + 20}L 0, 445S -3.5, 605S 2.2, 750S -.5, 850G 0`, sy: `${T - 10}L 1, 355O 1.04, 480G .98, 620G 1` },
    quai: { o: "12 6.3333", up: "deo", ty: `${T}L 0, 420G .2667, 575G 0` },
  }, { tron: true }),
  ve: { ...than(""), fill: than(netDen("dau", THAN) + den("dau", CHAM)).fill },
};
