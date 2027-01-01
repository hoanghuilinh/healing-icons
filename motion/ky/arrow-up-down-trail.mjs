import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { tenManh } from "./arrow-down-to-line.mjs";
const LEN = { mui: [7.6667, 3.6667], huong: [0, -1], dai: 11, toi: 16, canh: 5.6569 }, XUONG = { mui: [16.3333, 20.3333], huong: [0, 1], dai: 11, toi: 16, canh: 5.6569 };
const so = (n) => +n.toFixed(4);
/** Hai mũi tên đi ngược nhau. len, xuong: mốc của tenManh (mui, duoi, cup; dương là đi theo hướng chỉ); vet1: chấm dưới mũi tên lên, vet2: chấm trên mũi tên xuống, tính theo trục y của khung. */
export const thangMay = (dur, { len, xuong, vet1, vet2 }) => {
  const { yen, ...a } = tenManh(dur, LEN, len), { yen: _, ...b } = tenManh(dur, XUONG, xuong), dat = (o, p) => Object.fromEntries(Object.entries(o).map(([k, v]) => [p + k, v]));
  return { yen, ...dat(a, "a"), ...dat(b, "b"), c1: { o: "7.6667 18.8333", ty: vet1 }, c2: { o: "16.3333 5.1667", ty: vet2 } };
};
const ten = (p, H) => { const [x, y] = H.mui, h = H.huong[1], P = (u, v) => `${so(x - v * h)} ${so(y + u * h)}`; return net(p + "tl", `M${P(0, 0)}L${P(-H.toi, 0)}`, 1, AN) + net(p + "ct", `M${P(0, 0)}L${P(-4, -4)}`, 1, AN) + net(p + "cp", `M${P(0, 0)}L${P(-4, 4)}`, 1, AN); };
const dong = ten("a", LEN) + ten("b", XUONG), netYen = net("yen", "M20.3333 16.3333L16.3333 20.3333L12.3333 16.3333M16.3333 9.3333V20.3333M11.6667 7.6667L7.6667 3.6667L3.6667 7.6667M7.6667 14.6667V3.6667");
const vet = (c) => net("c2", "M16.3333 5V5.3333", c) + net("c1", "M7.6667 18.6667V19", c);
const TO = ["m21.0404 15.6263c-.3907-.3907-1.0235-.3907-1.414 0l-2.2929 2.2929v-8.586c0-.5521-.4479-1-1-1s-1 .4479-1 1v8.586l-2.2929-2.2929c-.3907-.3907-1.0235-.3907-1.414 0s-.3907 1.0235 0 1.414l4 4c.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l4-4c.3907-.3907.3907-1.0235 0-1.414Z", "m11.6667 8.6667c.2565 0 .5117-.0976.7071-.2929.3907-.3907.3907-1.0235 0-1.414l-4-4c-.3907-.3907-1.0235-.3907-1.414 0l-4 4c-.3907.3907-.3907 1.0235 0 1.414s1.0235.3907 1.414 0l2.2929-2.2929v8.586c0 .5521.4479 1 1 1s1-.4479 1-1v-8.586l2.2929 2.2929c.1953.1953.4505.2929.7071.2929Z"], CHAM = mang("c2", "m16.3333 6.3333c.5521 0 1-.4479 1-1v-.3333c0-.5521-.4479-1-1-1s-1 .4479-1 1v.3333c0 .5521.4479 1 1 1Z", 2) + mang("c1", "m7.6667 17.6667c-.5521 0-1 .4479-1 1v.3333c0 .5521.4479 1 1 1s1-.4479 1-1v-.3333c0-.5521-.4479-1-1-1Z", 2);
const DUR = 950;
export default {
  y: "Hai thang máy đối trọng: cabin lên bị kéo xuống một chút, cabin xuống nhích lên, rồi cáp kéo cái vọt lên cái tụt xuống lướt qua nhau, hãm lại ở tầng, hai chấm vệt đứng lại chỗ cũ một nhịp rồi mới nhảy đuổi theo",
  spec: spec(DUR, thangMay(DUR, {
    len: { mui: "150S -2.2, 170L -2.2, 290F 2, 335O 2.4, 470L 2.4, 700S -.5, 850S 0", duoi: "150S -1.1, 190L -1.1, 325F 1.6, 380O 2.2, 470L 2.2, 720S -.5, 860S 0", cup: "170L 0, 280F 7, 350O -5, 500S 0" },
    xuong: { mui: "185S -2.2, 205L -2.2, 325F 2, 370O 2.4, 505L 2.4, 735S -.5, 885S 0", duoi: "185S -1.1, 225L -1.1, 360F 1.6, 415O 2.2, 505L 2.2, 755S -.5, 895S 0", cup: "205L 0, 315F 7, 385O -5, 535S 0" },
    vet1: "165S .6, 240L .6, 365F -2, 415O -2.9, 530S -1.9, 760S .4, 880S 0", vet2: "200S -.6, 275L -.6, 400F 2, 450O 2.9, 565S 1.9, 795S -.4, 915S 0",
  }), { tron: true }),
  ve: {
    outline: vet(2) + netYen + dong, "outline-duo": vet(1) + netYen + dong,
    fill: CHAM + TO.map((d) => mang("yen", d)).join("") + dong, "fill-duo": mo(0.4, CHAM) + TO.map((d) => mang("yen", d)).join("") + dong,
  },
};
