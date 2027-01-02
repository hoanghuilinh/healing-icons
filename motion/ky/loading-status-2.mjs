import { spec, mang, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { nacMin } from "./v-shaped-arrow-down.mjs";
import { so } from "./menu.mjs";
// ===== Bơm tay: hai cần hai bên ấn vào bóp vòng, mỗi lần ấn hai mũi trong vòng quay nửa vòng =====
const MUI = ["m14.8913 13.0423c-.3099-.1967-.7227-.1055-.9199.2064-.4309.6791-1.168 1.0847-1.9713 1.0847-.5651 0-1.0796-.2165-1.492-.5651l.63-.6303c.1908-.1908.248-.4772.1445-.7265-.1028-.2493-.3464-.4115-.6159-.4115h-2c-.3685 0-.6667.2981-.6667.6667v2c0 .2695.1621.5131.4115.6159.0827.0345.1693.0508.2552.0508.1732 0 .3437-.0677.4713-.1953l.4313-.4313c.6595.5937 1.5035.96 2.4305.96 1.2624 0 2.4205-.6373 3.0976-1.7044.1972-.3105.1048-.7227-.2064-.9199Z", "m15.5885 8.7175c-.2487-.1035-.5364-.0463-.7265.1445l-.4313.4313c-.6595-.5937-1.5035-.96-2.4305-.96-1.2624 0-2.4205.6373-3.0976 1.7044-.1972.3105-.1048.7227.2064.9199.3092.1979.7233.1055.9199-.2064.4309-.6791 1.168-1.0847 1.9713-1.0847.5651 0 1.0796.2165 1.492.5651l-.63.6303c-.1908.1908-.248.4772-.1445.7265.1028.2493.3464.4115.6159.4115h2c.3685 0 .6667-.2981.6667-.6667v-2c0-.2695-.1621-.5131-.4115-.6159Z"];
const MUI_TO = ["m14.2363 14c-.5691.6355-1.3841 1-2.2363 1-.9095 0-1.7339-.4147-2.296-1.0944l.7675-.7676c.1908-.1908.248-.4772.1445-.7265-.1028-.2493-.3464-.4115-.6159-.4115h-2.6667c-.3685 0-.6667.2981-.6667.6667v2.6667c0 .2695.1621.5131.4115.6159.0827.0345.1693.0508.2552.0508.1732 0 .3437-.0677.4713-.1953l.4713-.4713c.9341 1.0472 2.2727 1.6667 3.724 1.6667 1.4199 0 2.778-.6068 3.7259-1.6653.3685-.4115.334-1.0436-.0775-1.4121-.4121-.3692-1.0456-.334-1.4121.0775Z", "m16.9219 8.0508c-.2487-.1041-.5352-.0469-.7265.1445l-.4713.4713c-.9339-1.0475-2.2727-1.6667-3.724-1.6667-1.4199 0-2.778.6068-3.7259 1.6653-.3685.4115-.334 1.0436.0775 1.4121.4115.3697 1.0443.334 1.4121-.0775.5691-.6355 1.3841-1 2.2363-1 .9095 0 1.7339.4147 2.296 1.0944l-.7675.7676c-.1908.1908-.248.4772-.1445.7265.1028.2493.3464.4115.6159.4115h2.6667c.3685 0 .6667-.2981.6667-.6667v-2.6667c0-.2695-.1621-.5131-.4115-.6159Z"];
/** p: độ bóp. 1 là hai cần ấn vào `L.vao`, vòng hẹp ngang cao dọc; âm là hai cần kéo ra, vòng bè ngang. */
const dang = (L, p) => { const k = p > 0 ? L.hep : L.be; return [7.6667 - p * k, 7.6667 + p * k * 0.7, 1.3333 + p * (p > 0 ? L.vao : L.ra)]; };
const r2 = (n) => so(Math.floor((n - 0.004) * 100) / 100);
// Bán kính ghi nhỏ hơn nửa dây cung một chút để trình duyệt tự nới cho khít: lớn hơn dù 0,005 là hai nửa vòng lệch nhau 0,3 đơn vị.
const elip = (rx, ry) => { const a = `a${r2(rx)} ${r2(ry)} 0 1 0 `; return `M${so(12 - rx)} 12${a}${so(2 * rx)} 0${a}${so(-2 * rx)} 0Z`; };
/** bop: mốc độ bóp; r: mốc hai mũi quay (quanh tâm vòng). L: { vao, hep, ra, be } theo đơn vị. */
export const bomTay = (dur, L, bop, r) => {
  const P = dangNe(dur, "v", nacMin(dur, [doc("tx", bop, dur)], [0.09], [0.05]), [0.05]);
  const vong = ([v]) => { const [rx, ry] = dang(L, v); return elip(rx, ry); }, dia = ([v]) => { const [rx, ry] = dang(L, v); return elip(rx + 1, ry + 1); };
  // lui: ở hình đặc cần dừng ngay trong mép đĩa, kẻo đầu tròn đè lên khuyết của mũi.
  const can = (lui) => ([v]) => { const [rx, , x] = dang(L, v), g = 12 - rx - lui; return `M${so(x)} 12H${so(g)}M${so(24 - x)} 12H${so(24 - g)}`; };
  const mui = (D, c) => D.map((d) => mang("mui", d, c)).join(""), lo = MUI_TO.map((d) => `<path data-part="mui" fill="#000" d="${d}"/>`).join("");
  const vien = lopDang(P, (x) => vong(x) + can(0)(x), "net");
  return {
    spec: spec(dur, { ...P.bp, mui: { o: "12 12", r } }, { tron: true }),
    ve: {
      outline: vien + mui(MUI, 2), "outline-duo": mo(0.3, lopDang(P, vong, "mang", 2)) + vien + mui(MUI, 1),
      fill: khoet(lo, lopDang(P, dia, "mang")) + lopDang(P, can(0.8), "net"), "fill-duo": mo(0.4, lopDang(P, dia, "mang", 2) + lopDang(P, can(0.8), "net", 2)) + mui(MUI_TO, 1),
    },
  };
};
export default {
  y: "Bơm tay: hai cần hai bên nhích ra lấy đà rồi cùng ấn mạnh vào, bóp vòng hẹp lại và cao lên, hai mũi bên trong bị đẩy quay nửa vòng, vòng căng trả hất hai cần ra, rồi ấn nhịp thứ hai quay nốt nửa vòng, vòng tròn lại",
  ...bomTay(960, { vao: 2.5, hep: 1.05, ra: 0.38, be: 0.5 }, "75S -.6, 205S 1, 255L 1, 370S -.7, 385L -.7, 510S .84, 552L .84, 680S -.4, 850S 0", "100L 0, 375S 180, 402L 180, 675S 365, 820S 360"),
};
