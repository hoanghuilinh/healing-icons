import { spec, net, mang, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { tuiXach } from "./bag-user.mjs";
// Dấu than nằm trong lòng túi, túi không khuyết: bản Fill dấu là lỗ, ba bản kia là hình.
const THAN = "M9 7.75V10.25", CHAM = "M9 14a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z", THAND = "M9 8V10.75", CHAMD = "M9 13.75a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const KIN = "13.319C14.491 16.25 15.413 15.246 15.311 14.077Z", TUI = "M15.4055 6.512C15.2805 5.08 14.1045 4 12.6675 4H5.3335C3.8965 4 2.7185 5.08 2.5945 6.512L1.9425 14.012C1.8755 14.778 2.1355 15.542 2.6545 16.109C3.1735 16.676 3.9125 17.001 4.6815 17.001H13.3185C14.0875 17.001 14.8265 16.676 15.3455 16.109C15.8645 15.542 16.1245 14.778 16.0575 14.012L15.4055 6.512Z";
const than = (ho) => tuiXach({
  mep: ["15.311 14.077", KIN], ho, to: TUI, toD: TUI,
  nen: "M5.334 4.75H12.667C13.704 4.75 14.57 5.543 14.659 6.577L15.311 14.077C15.413 15.246 14.491 16.25 13.319 16.25H4.681C3.508 16.25 2.587 15.245 2.689 14.077L3.341 6.577C3.431 5.543 4.297 4.75 5.334 4.75Z",
}, (c, s) => (s === "fill" ? "" : s === "fill-duo" ? net("dau", THAND, c) + mang("dau", CHAMD, c) : net("dau", THAN, c) + mang("dau", CHAM, c)));
const T = 300;
export default {
  y: "Dấu than rút lên miệng túi rồi gõ mạnh xuống đáy, túi bị nện võng đáy kéo quai căng, rồi giật đu sang hai bên quanh tay cầm và đứng yên",
  spec: spec(880, {
    dau: { o: "9 14", up: "deo", ty: `150O -1.6, 200L -1.6, ${T}F .5, 365L .5, 500G 0`, s: `150O .84, 200L .84, ${T}F 1.07, 390L 1.07, 560G 1`, tx: `${T + 20}L 0, 435S -.3, 590G .2, 760G 0` },
    deo: { o: "9 .75", r: `${T}L 0, 420S 4.5, 575S -3, 720S .6, 830G 0`, ty: `${T}L 0, ${T + 30}L .1, 720L .1, 830G 0` },
    tui: { o: "9 4.75", up: "deo", k: `${T + 20}L 0, 445S -3.5, 605S 2.2, 750S -.5, 850G 0`, sy: `${T - 10}L 1, 355O 1.04, 480G .98, 620G 1` },
    quai: { o: "9 4.75", up: "deo", ty: `${T}L 0, 420G .2, 575G 0` },
  }, { tron: true }),
  ve: { ...than(""), fill: than(netDen("dau", THAN) + den("dau", CHAM)).fill },
};
