import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
const DAU = "M8 8.25c1.7949 0 3.25-1.456 3.25-3.25s-1.4551-3.25-3.25-3.25-3.25 1.456-3.25 3.25 1.4551 3.25 3.25 3.25Z", DAUT = "M8 8.5c1.9329 0 3.5-1.5681 3.5-3.5s-1.5671-3.5-3.5-3.5-3.5 1.5681-3.5 3.5 1.5671 3.5 3.5 3.5Z", VAI = "M1.953 14.5c1.2044-1.8187 3.2062-3.0605 5.5059-3.2301";
const VAIT = "M1.4792 13.3595c1.5671-2.1718 3.9716-3.3618 6.5311-3.3595 2.5545.0023 5.1074 1.012 6.662 3.3595.1525.2302.1661.5257.0354.769s-.3845.3951-.6607.3951H2.1045c-.2762 0-.53-.1518-.6607-.3951-.1307-.2433-.1171-.5388.0354-.769Z";
const LON = "m17.6575,6.526l-1.263-.421-.421-1.263c-.137-.408-.812-.408-.949,0l-.421,1.263-1.263.421c-.204.068-.342.259-.342.474s.138.406.342.474l1.263.421.421,1.263c.068.204.26.342.475.342s.406-.138.475-.342l.421-1.263,1.263-.421c.204-.068.342-.259.342-.474s-.138-.406-.342-.474h-.001Z", NHO = "m3.4925,8.519l-.946-.315-.316-.947c-.102-.306-.609-.306-.711,0l-.316.947-.946.315c-.153.051-.257.194-.257.356s.104.305.257.356l.946.315.316.947c.051.153.194.256.355.256s.305-.104.355-.256l.316-.947.946-.315c.153-.051.257-.194.257-.356s-.104-.305-.257-.356h.001Z", CHAM = "M14.2495 1.5a.75.75 0 1 0 0 1.5a.75.75 0 1 0 0-1.5";
// Nắp máy gập quanh bản lề ở đáy: mép trên (có hai góc bo) chỉ trượt, hai cạnh bên quay quanh chân và dài ngắn bằng nét đứt, nên nét luôn đủ dày. Ruột nắp là mảng nghiêng xiên theo, mép giấu dưới nét.
const TREN = "M10.618 11.55c.08-.18 .259-.3 .457-.3h5.406c.362 0 .604 .37 .457 .7", TRAI = "M8.75 15.75L10.618 11.55", PHAI = "M15.382 15.45L16.938 11.95", DAY = "M5.75 15.75H14.925c.198 0 .377-.12 .457-.3";
const RUOT = "M14.925 15.75h-6.175l1.868-4.2c.08-.1801 .259-.3 .457-.3h5.406c.362 0 .604 .37 .457 .7l-1.556 3.5c-.08 .1801-.259 .3-.457 .3Z";
const DUR = 920, T = 325, DO = 180 / Math.PI;
const H = track("sy", `165O .5, 200L .5, ${T}F 1, 415O 1.09, 590G .98, 740G 1`, DUR), X = track("tx", `165O -.8, 200L -.8, ${T}F 0, 415O -.12, 590G 0`, DUR);
const canh = ([ox, oy], [px, py]) => khung(DUR, `${ox} ${oy}`, undefined, (t) => {
  const a = px - ox, b = py - oy, x = a + tai(X, t), y = b + (1 - tai(H, t)) * 4.5;
  return { r: (Math.atan2(y, x) - Math.atan2(b, a)) * DO, d: Math.max(0, 1 - Math.hypot(x, y) / Math.hypot(a, b)) };
});
const may = (f) => f("day", DAY) + f("trai", TRAI) + f("phai", PHAI) + f("tren", TREN), dom = (c) => mang("lon", LON, c) + mang("cham", CHAM, c) + mang("nho", NHO, c);
const HO = may((p, d) => netDen(p, d, 4.5)) + den("ruot", RUOT) + `<path data-part="than" fill="#000" stroke="#000" stroke-width="4.3" stroke-linejoin="round" d="${RUOT}"/>`;
const mayDac = (c) => mang("ruot", RUOT, c) + may((p, d) => net(p, d, c));
// Đốm: thu còn nửa lúc nắp khép, rồi loé to xoay một phần tư vòng, đốm gần màn hình loé trước.
const loe = (a, to, b) => ({ deu: 90, s: `${a}O .5, ${b}L .5, ${b + 110}O ${to}, ${b + 145}L ${to}, ${b + 280}G .94, ${b + 380}G 1`, r: `${a}O -20, ${b}L -20, ${b + 170}S 96, ${b + 300}G 90` });
export default {
  y: "Nắp máy tính gập xuống, đầu cúi nhìn theo, rồi nắp bật mở, ánh sáng loé lần lượt qua ba đốm làm người ngả đầu ra sau trầm trồ rồi về chỗ",
  spec: spec(DUR, {
    tren: khung(DUR, "13 11.5", undefined, (t) => ({ tx: tai(X, t), ty: (1 - tai(H, t)) * 4.5 })),
    trai: canh([8.75, 15.75], [10.618, 11.55]), phai: canh([15.382, 15.45], [16.938, 11.95]),
    ruot: khung(DUR, "8.75 15.75", undefined, (t) => { const h = tai(H, t); return { sy: h, k: Math.atan(-tai(X, t) / (4.5 * h)) * DO }; }),
    day: { o: "9 15.75" },
    lon: { o: "15.499 7", ...loe(150, 1.18, T - 10), tx: `150O -.12, ${T}L -.12, 425O -.7, 465L -.7, 600G -.12, 818L -.12, 919G 0`, ty: `${T}L 0, 425O -.75, 465L -.75, 600G 0` },
    cham: { o: "14.2495 2.25", ...loe(170, 1.35, T + 55), ty: `${T}L 0, 425O -.8, 510L -.8, 660G 0`, tx: `${T}L 0, 425O .5, 510L .5, 660G 0` },
    nho: { o: "1.875 8.875", ...loe(190, 1.08, T + 110), tx: `2L .1, 190O .12, ${T + 110}L .12, ${T + 220}O .4, ${T + 255}L .4, 650G .25, 730G .12, 818L .12, 919G 0`, ty: `${T + 110}L 0, ${T + 220}O .1, ${T + 255}L .1, 715G 0` },
    than: { o: "6 17", r: `${T}L 0, 450O -4, 495L -4, 670G .8, 820G 0` },
    mat: { o: "8 5", tx: `50L 0, 190O .3, ${T}L .3, 450O -.75, 495L -.75, 680G .15, 830G 0`, ty: `50L 0, 190O .7, ${T}L .7, 450O -.45, 495L -.45, 680G .15, 830G 0` },
  }, { tron: true }),
  ve: {
    outline: net("mat", DAU) + net("than", VAI) + may((p, d) => net(p, d)) + dom(2),
    "outline-duo": mang("ruot", RUOT, 2, 'opacity=".3"') + net("mat", DAU) + net("than", VAI) + may((p, d) => net(p, d)) + dom(1),
    fill: khoet(HO, mang("than", VAIT)) + mang("mat", DAUT) + mayDac(2) + dom(2),
    "fill-duo": mang("than", VAIT, 2, 'opacity=".4"') + mang("mat", DAUT, 2, 'opacity=".4"') + mayDac(1) + dom(1),
  },
};
