import { spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
export const HINH = { d: [17, 12], h: 0, L: 11.785, n: 3 };
const DUR = 840;
// Lúc bóp, đỉnh lùi vừa phải để hai ngọn thò ra sau: dấu dài và nhọn dần theo từng nấc, không dời cả khối.
export default {
  y: "Như cái kẹp tóc lò xo: hai cánh bị bóp nhọn từng nấc, tách một cái, tách cái nữa, buông tay thì bung toang ra, đà bung bắn dấu vọt sang phải, rồi cánh rung khép về",
  spec: spec(DUR, nhipGoc("g", HINH, {
    tien: "85S -1, 145L -1, 210S -2.2, 262L -2.2, 415G 4.7, 450L 4.7, 665S -.45, 805S 0",
    m: "85S -10, 145L -10, 210S -19, 262L -19, 395S 11, 435L 11, 580S -6, 730S 2, 820S 0",
    c: "262L 0, 325S -12, 415S 8, 510S -6, 640S 3, 760S 0",
  }, DUR), { tron: true }),
  ve: veGoc([{ ten: "g", hinh: HINH, to: "M17.7067 11.2933 9.3733 2.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l7.6267 7.6267-7.6267 7.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l8.3333-8.3333c.3907-.3907.3907-1.024 0-1.4147Z" }]),
};
