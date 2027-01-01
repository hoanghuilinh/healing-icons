import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { CHAY, NGHI, tuyen, vach } from "./arrows-opposite-direction-x.mjs";
// Hai nửa giống nhau qua tâm: mỗi nửa là một sợi dây, đầu là nửa mũi tên, đi ngang tới góc rồi vòng theo nửa đường tròn.
//   nửa dưới (q 1) đi sang trái, nửa trên (q -1) sang phải. dat: cả nửa trượt theo hướng tên; mui: mũi đi tới (tính cả dat); rut: `nen`: nền mờ của Outline Duo đi theo mấy phần (chênh với cung dưới .9 để nét che hết); đầu tự do của cung rút lại, độ (âm là dài thêm, tối đa -5)
const R = 9.6667, RAD = Math.PI / 180, so = (v) => +v.toFixed(4), THEM = 8, DAI = 156.13;
const nua = (k, q) => {
  const p = (x, y) => [12 + q * (x - 12), 12 + q * (y - 12)], P = (x, y) => p(x, y).map(so).join(" "), g = (a) => P(12 + R * Math.cos(a * RAD), 12 + R * Math.sin(a * RAD));
  const T = vach(k, p(8.3333, 14.3333), p(21.3832, 14.3333), 4), buoc = (DAI + THEM) / 17;
  const cung = `M${P(21.3832, 14.3333)}` + Array.from({ length: 17 }, (_, i) => `A${R} ${R} 0 0 1 ${g(13.97 + buoc * (i + 1))}`).join("");
  const moc = `M${P(8.3333, 14.3333)}L${P(11.6667, 17.6667)}`, MUI = `M${P(11.6667, 17.6667)}L${P(8.3333, 14.3333)}H${so(p(36, 0)[0])}`;
  return {
    net: (c) => T.net(c) + net(k + "m", moc, c, AN) + net(k + "c", cung, c, AN),
    lo: net(k + "l", MUI).replaceAll("currentColor", "#000"), to: net(k + "l", MUI),
    nua: (r) => `M${P(12 - r, 12)}A${r} ${r} 0 0 0 ${P(12 + r, 12)}V${so(12 - q * 0.7)}H${so(p(12 - r, 0)[0])}Z`,
    di: (dur, { mui, dat, rut, nen = 0.4 }) => {
      const m = tuyen(mui, -q), s = tuyen(dat, -q);
      return { ...T.di(dur, { mui, duoi: dat }), [k + "m"]: { o: "12 12", tx: m, ...CHAY(dur) }, [k + "c"]: { o: "12 12", tx: s, d: rut.replace(/^/, "0L 0, ").replace(/(\s)(-?[\d.]+)(?=,|$)/g, (_, a, v) => a + so((+v + THEM) / (DAI + THEM) / 1.01)), ...CHAY(dur) }, [k + "l"]: { o: "12 12", tx: m }, [k + "n"]: { o: "12 12", tx: s }, [k + "f"]: { o: "12 12", tx: s, ...CHAY(dur) }, [k + "g"]: { o: "12 12", tx: tuyen(s, nen) } };
    },
  };
};
export const D = nua("d", 1), T = nua("t", -1);
export const truot = (dur, duoi, tren) => spec(dur, { ...NGHI(dur), ...D.di(dur, duoi), ...T.di(dur, tren) }, { tron: true });
const DUOI = "M11.6667 17.6667 8.3333 14.3333H21.3832C20.3393 18.5448 16.5343 21.6667 12 21.6667 7.2287 21.6667 3.2648 18.2098 2.476 13.6641", TREN = "M12.3333 6.3333 15.6667 9.6667H2.6168C3.6607 5.4552 7.4657 2.3333 12 2.3333 16.7713 2.3333 20.7352 5.7902 21.524 10.3358";
const trong = (id, h, r, hinh) => `<mask id="ID${id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path data-part="${h === D ? "dn" : "tn"}" fill="#fff" d="${h.nua(r)}"/></mask><g data-lop="" mask="url(#ID${id})">${hinh}</g>`;
export default {
  y: "Như quầy đổi tiền: hai nửa vòng nhích lùi, hai mũi tên rụt về, rồi cùng vọt qua nhau theo hai chiều, kéo nửa vòng trên sang phải, nửa dưới sang trái, đầu dây cung bị lôi ngắn lại, rồi hai nửa khớp thành vòng tròn",
  spec: truot(920, {
    mui: "185S -3.2, 205L -3.2, 375S 3.4, 455L 3.4, 760S -.25, 880G 0", dat: "185S -.6, 205L -.6, 390S 1.15, 455L 1.15, 760S -.12, 880G 0", rut: "185S -4, 205L -4, 400S 24, 455L 24, 760S -1, 880G 0",
  }, {
    mui: "215S -3.2, 240L -3.2, 410S 3.4, 485L 3.4, 790S -.25, 895G 0", dat: "215S -.6, 240L -.6, 425S 1.15, 485L 1.15, 790S -.12, 895G 0", rut: "215S -4, 240L -4, 435S 24, 485L 24, 790S -1, 895G 0",
  }),
  ve: {
    outline: net("yen", DUOI, 2) + D.net(2) + net("yen", TREN) + T.net(1),
    "outline-duo": mo(0.3, mang("dg", D.nua(R), 2), mang("tg", T.nua(R), 2)) + net("yen", DUOI) + D.net(1) + net("yen", TREN) + T.net(1),
    fill: mang("yen", "m10.7473 15.3333 1.6263 1.6263c.3907.3907.3907 1.0235 0 1.414-.1953.1953-.4512.2929-.7071.2929s-.5117-.0976-.7071-.2929l-3.3333-3.3333c-.2859-.2859-.3717-.7161-.2168-1.0899s.5195-.6172.9239-.6172h14.2407c.0549-.4379.0927-.8808.0927-1.3333 0-5.8815-4.7852-10.6667-10.6667-10.6667C7.2832 1.3333 3.278 4.414 1.8741 8.6667h11.3784l-1.6263-1.6263c-.3907-.3907-.3907-1.0235 0-1.414s1.0235-.3907 1.414 0l3.3333 3.3333c.2859.2859.3717.7161.2168 1.0899s-.5195.6172-.9239.6172H1.426c-.0549.4379-.0927.8808-.0927 1.3333 0 5.8815 4.7852 10.6667 10.6667 10.6667 4.7168 0 8.722-3.0807 10.1259-7.3333h-11.3784Z") + khoet(D.lo + T.lo, mang("df", D.nua(R + 1), 1, AN) + mang("tf", T.nua(R + 1), 1, AN), "f"),
    "fill-duo": mo(0.4, mang("dn", D.nua(R + 1), 2), mang("tn", T.nua(R + 1), 2)) + trong("d", D, R + 1, D.to) + trong("t", T, R + 1, T.to),
  },
};
