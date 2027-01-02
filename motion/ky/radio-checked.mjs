import { spec, mang, mo, khoet, den } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { dia } from "./quick-access.mjs";
// ===== Nút bấm có lò xo: nhân bị ấn lún, vành siết lại; nhả ra thì nhân bật to, vành bị thúc nở sau một nhịp =====
const s = (n) => `${+n.toFixed(4) + 0}`, tron = (r) => `M${s(12 - r)} 12a${s(r)} ${s(r)} 0 1 0 ${s(2 * r)} 0a${s(r)} ${s(r)} 0 1 0 ${s(-2 * r)} 0Z`;
/** nhan: mốc nhân (s, ty); no: mốc vành nở ra; mat: mốc vành lên xuống. */
export const nutBam = (dur, { nhan, no, mat, nac = 0.2 }) => {
  const f = doc("tx", no, dur), P = dangNe(dur, "v", (t) => [f(t)], [nac], { up: "mat", tranh: [mat] }), vanh = ([k]) => tron(9.6667 + k), N = { o: "12 12", ...nhan };
  return {
    spec: spec(dur, { ...P.bp, mat: { o: "12 12", ty: mat }, nhan: N }, { tron: true }),
    ve: { outline: lopDang(P, vanh, "net") + mang("nhan", tron(5.3333), 2), "outline-duo": mo(0.3, lopDang(P, vanh, "mang", 2)) + lopDang(P, vanh, "net") + mang("nhan", tron(5.3333)), fill: khoet(den("nhan", dia(4)), lopDang(P, ([k]) => dia(10.6667 + k), "mang")), "fill-duo": mo(0.4, lopDang(P, ([k]) => tron(10.6667 + k), "mang", 2)) + mang("nhan", tron(5.3333)) },
  };
};
export default {
  y: "Nút bấm lò xo: nhân bị ấn lún xuống nhỏ lại, vành siết nhẹ theo, nhả tay thì nhân bật phồng to gần đầy lòng nút, thúc vành nở căng trễ một nhịp, rồi cả hai xẹp về",
  ...nutBam(900, {
    nhan: { s: "150S .83, 215L .83, 360S 1.5, 430L 1.5, 590S .93, 740S 1", ty: "150S .8, 215L .8, 360S -.4, 430L -.4, 590S .2, 740S 0" },
    no: "60L 0, 190S -.5, 245L -.5, 385S 1.05, 455L 1.05, 620S -.2, 760S 0", mat: "60L 0, 190S .7, 245L .7, 390S 0",
  }),
};
