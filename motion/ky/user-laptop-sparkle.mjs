import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
const DAU = "M10.6667 11c2.3932 0 4.3333-1.9413 4.3333-4.3333s-1.9401-4.3333-4.3333-4.3333-4.3333 1.9413-4.3333 4.3333 1.9401 4.3333 4.3333 4.3333Z", DAUT = "M10.6667 11.3333c2.5772 0 4.6667-2.0908 4.6667-4.6667s-2.0895-4.6667-4.6667-4.6667-4.6667 2.0908-4.6667 4.6667 2.0895 4.6667 4.6667 4.6667Z", VAI = "M2.604 19.3333c1.6059-2.4249 4.2749-4.0807 7.3412-4.3068";
const VAIT = "M1.9723 17.8127c2.0895-2.8957 5.2955-4.4824 8.7081-4.4793 3.406.0031 6.8099 1.3493 8.8827 4.4793.2033.3069.2215.7009.0472 1.0253s-.5127.5268-.8809.5268H2.806c-.3683 0-.7067-.2024-.8809-.5268-.1743-.3244-.1561-.7184.0472-1.0253Z";
const LON = "m23.5433,8.7013l-1.684-.5613-.5613-1.684c-.1827-.544-1.0827-.544-1.2653,0l-.5613,1.684-1.684.5613c-.272.0907-.456.3453-.456.632s.184.5413.456.632l1.684.5613.5613,1.684c.0907.272.3467.456.6333.456s.5413-.184.6333-.456l.5613-1.684,1.684-.5613c.272-.0907.456-.3453.456-.632s-.184-.5413-.456-.632h-.0013Z", NHO = "m4.6567,11.3587l-1.2613-.42-.4213-1.2627c-.136-.408-.812-.408-.948,0l-.4213 1.2627-1.2613.42c-.204.068-.3427.2587-.3427.4747s.1387.4067.3427.4747l1.2613.42.4213 1.2627c.068.204.2587.3413.4733.3413s.4067-.1387.4733-.3413l.4213-1.2627 1.2613-.42c.204-.068.3427-.2587.3427-.4747s-.1387-.4067-.3427-.4747h.0013Z", CHAM = "M18.9993 2a1 1 0 1 0 0 2a1 1 0 1 0 0-2";
// Nắp máy gập quanh bản lề ở đáy: mép trên (có hai góc bo) chỉ trượt, hai cạnh bên quay quanh chân và dài ngắn bằng nét đứt, nên nét luôn đủ dày. Ruột nắp là mảng nghiêng xiên theo, mép giấu dưới nét.
const TREN = "M14.1573 15.4c.1067-.24 .3453-.4 .6093-.4h7.208c.4827 0 .8053 .4933 .6093 .9333", TRAI = "M11.6667 21L14.1573 15.4", PHAI = "M20.5093 20.6L22.584 15.9333", DAY = "M7.6667 21H19.9c.264 0 .5027-.16 .6093-.4";
const RUOT = "M19.9 21h-8.2333l2.4907-5.6c.1067-.2401 .3453-.4 .6093-.4h7.208c.4827 0 .8053 .4933 .6093 .9333l-2.0747 4.6667c-.1067 .2401-.3453 .4-.6093 .4Z";
const DUR = 920, T = 325, DO = 180 / Math.PI;
const H = track("sy", `165O .5, 200L .5, ${T}F 1, 415O 1.09, 590G .98, 740G 1`, DUR), X = track("tx", `165O -1.0667, 200L -1.0667, ${T}F 0, 415O -.16, 590G 0`, DUR);
const canh = ([ox, oy], [px, py]) => khung(DUR, `${ox} ${oy}`, undefined, (t) => {
  const a = px - ox, b = py - oy, x = a + tai(X, t), y = b + (1 - tai(H, t)) * 6;
  return { r: (Math.atan2(y, x) - Math.atan2(b, a)) * DO, d: Math.max(0, 1 - Math.hypot(x, y) / Math.hypot(a, b)) };
});
const may = (f) => f("day", DAY) + f("trai", TRAI) + f("phai", PHAI) + f("tren", TREN), dom = (c) => mang("lon", LON, c) + mang("cham", CHAM, c) + mang("nho", NHO, c);
const HO = may((p, d) => netDen(p, d, 6)) + den("ruot", RUOT) + `<path data-part="than" fill="#000" stroke="#000" stroke-width="5.7333" stroke-linejoin="round" d="${RUOT}"/>`;
const mayDac = (c) => mang("ruot", RUOT, c) + may((p, d) => net(p, d, c));
// Đốm: thu còn nửa lúc nắp khép, rồi loé to xoay một phần tư vòng, đốm gần màn hình loé trước.
const loe = (a, to, b) => ({ deu: 90, s: `${a}O .5, ${b}L .5, ${b + 110}O ${to}, ${b + 145}L ${to}, ${b + 280}G .94, ${b + 380}G 1`, r: `${a}O -20, ${b}L -20, ${b + 170}S 96, ${b + 300}G 90` });
export default {
  y: "Nắp máy tính gập xuống, đầu cúi nhìn theo, rồi nắp bật mở, ánh sáng loé lần lượt qua ba đốm làm người ngả đầu ra sau trầm trồ rồi về chỗ",
  spec: spec(DUR, {
    tren: khung(DUR, "17.3333 15.3333", undefined, (t) => ({ tx: tai(X, t), ty: (1 - tai(H, t)) * 6 })),
    trai: canh([11.6667, 21], [14.1573, 15.4]), phai: canh([20.5093, 20.6], [22.584, 15.9333]),
    ruot: khung(DUR, "11.6667 21", undefined, (t) => { const h = tai(H, t); return { sy: h, k: Math.atan(-tai(X, t) / (6 * h)) * DO }; }),
    day: { o: "12 21" },
    lon: { o: "20.6653 9.3333", ...loe(150, 1.18, T - 10), tx: `150O -.16, ${T}L -.16, 425O -.9333, 465L -.9333, 600G -.16, 818L -.16, 919G 0`, ty: `${T}L 0, 425O -1, 465L -1, 600G 0` },
    cham: { o: "18.9993 3", ...loe(170, 1.35, T + 55), ty: `${T}L 0, 425O -1.0667, 510L -1.0667, 660G 0`, tx: `${T}L 0, 425O .6667, 510L .6667, 660G 0` },
    nho: { o: "2.5 11.8333", ...loe(190, 1.08, T + 110), tx: `2L .1333, 190O .16, ${T + 110}L .16, ${T + 220}O .5333, ${T + 255}L .5333, 650G .3333, 730G .16, 818L .16, 919G 0`, ty: `${T + 110}L 0, ${T + 220}O .1333, ${T + 255}L .1333, 715G 0` },
    than: { o: "8 22.6667", r: `${T}L 0, 450O -4, 495L -4, 670G .8, 820G 0` },
    mat: { o: "10.6667 6.6667", tx: `50L 0, 190O .4, ${T}L .4, 450O -1, 495L -1, 680G .2, 830G 0`, ty: `50L 0, 190O .9333, ${T}L .9333, 450O -.6, 495L -.6, 680G .2, 830G 0` },
  }, { tron: true }),
  ve: {
    outline: net("mat", DAU) + net("than", VAI) + may((p, d) => net(p, d)) + dom(2),
    "outline-duo": mang("ruot", RUOT, 2, 'opacity=".3"') + net("mat", DAU) + net("than", VAI) + may((p, d) => net(p, d)) + dom(1),
    fill: khoet(HO, mang("than", VAIT)) + mang("mat", DAUT) + mayDac(2) + dom(2),
    "fill-duo": mang("than", VAIT, 2, 'opacity=".4"') + mang("mat", DAUT, 2, 'opacity=".4"') + mayDac(1) + dom(1),
  },
};
