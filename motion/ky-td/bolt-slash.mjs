import { spec } from "./_td.mjs";
import goc, { chemSet } from "../ky/bolt-slash.mjs";
const DUR = 1000;
const { vach, ...con } = chemSet(DUR, { a: 430, b: 525, khoa: [430, 520], co: 0.97, ra: 2.3, xoay: 17, giat: 1 }, {
  sy: "94L 1, 190O .82, 225L .82, 315F 1.16, 385O .86, 405L .86, 475F 1.1, 520O 1", sx: "94L 1, 190O 1.1, 225L 1.1, 315F .88, 385O 1.07, 405L 1.07, 475F .94, 520O 1",
  r2: "94L 0, 190O -10, 225L -10, 315F 10, 385O 4, 405L 4, 475F -4, 520O 0", tx2: "94L 0, 190O -1.2, 225L -1.2, 315F 0", ty2: "94L 0, 190O -3.2, 225L -3.2, 315F 1.2, 385O -2, 405L -2, 475F .8, 520O 0",
}, 12, 20);
// Vạch rút hẳn ra ngoài góc rồi lao về chém.
const xa = (k) => `60L 0, 190G ${2 * k}, 430L ${2 * k}, 512F 0`;
export default {
  y: "Vạch bay ra khỏi góc thì điện nối lại, tia sét liền thân co rúm vọt lên cao rồi giáng xuống hai nhát dài hết cỡ, vạch lao về chém phập ngang thân, ngọn sét giật ngược lên, mũi sét đứt lìa văng xoay ra xa rồi khớp về",
  spec: spec(DUR, { ...con, vach: { ...vach, tx2: xa(1), ty2: xa(-1) } }, { tron: true }),
  ve: goc.ve,
};
