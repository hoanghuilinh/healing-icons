import { spec, net, mang, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { giuaDang } from "./suitcase-plus.mjs";
const BUT = "M13.7959 15.9543L16.9571 12.7931C17.3476 12.4026 17.3476 11.7693 16.9571 11.3788L16.3713 10.7931C15.9808 10.4026 15.3476 10.4026 14.9571 10.7931L11.7959 13.9543L11.0001 16.7502L13.7959 15.9543Z";
// Fill: hình đã chuẩn hoá của web; Fill Duo: hình gốc.
const BUTT = "M17.37 10.733l-.169-.168-.167-.168c-.66-.662-1.813-.661-2.475 0l-3.161 3.16a.75.75 0 0 0-.18.286l-.92 2.671a.749.749 0 0 0 .954.954l2.67-.921a.75.75 0 0 0 .286-.179l3.161-3.16c.33-.332.513-.77.513-1.238s-.182-.907-.513-1.238";
const BUTD = "m17.2373,10.5986l-.3359-.3359c-.6816-.6826-1.793-.6826-2.4746,0l-3.1611,3.1611c-.0801.0806-.1416.1782-.1787.2856l-.9209,2.6709c-.0938.2715-.0244.5723.1787.7749.1426.1431.335.2197.5303.2197.082,0,.1641-.0132.2441-.041l2.6709-.9209c.1084-.0371.2061-.0981.2861-.1787l3.1611-3.1611c.3311-.3306.5127-.77.5127-1.2373,0-.4678-.1826-.9072-.5127-1.2373Z";
// Cùng động từ với calendar-pen: ngòi kẻ một nét dài gần thẳng từ trái sang phải, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N, DUR] = [150, 495, 32, 900], n2 = (v) => +v.toFixed(3);
// Góc nghiêng của bút ở mỗi lúc: dựng lên vừa đủ để đuôi bút còn cách mép phải khung một chút.
const DUOI = [[16.9571, 12.7931], [17.25, 12.086], [16.9571, 11.3788], [16.3713, 10.7931]];
const dung = (x) => { let r = 4; while (Math.max(...DUOI.map(([a, b]) => { const g = (r * Math.PI) / 180; return x + (a - 11) * Math.cos(g) - (b - 16.75) * Math.sin(g); })) > 17.02) r -= 0.1; return r; };
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.5 * u + 0.5 * u * u * (3 - 2 * u);
  return { e, t: Math.round(T0 + (T1 - T0) * u), x: 10.55 + 3.15 * e, y: 17.05 - 0.12 * Math.sin(Math.PI * e), r: dung(10.55 + 3.15 * e) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.4, C = vet[N];
const VET = "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L");
const COBUT = { o: "11 16.75", tx: `${moc((v) => v.x - 11)}, 505L ${n2(C.x - 11)}, 735G -.3, 870G 0`, ty: `85O -.8, ${moc((v) => v.y - 16.75)}, 505L ${n2(C.y - 16.75)}, 615G -.15, 735G 0`, r: `${moc((v) => v.r)}, 505L ${C.r}, 745G 1, 860G 0` };
// Vali bị ngòi bút kéo lăn theo sang phải, thân ngả về sau; bút dừng thì quai còn đà chồm tới, bút nhả thì vali lăn về.
const THAN = { o: "9 16", tx: `${T0}L 0, ${T1}S .85, 570L .85, 735S -.25, 850S 0`, r: `${T0}L 0, 345S -4, ${T1}S -3.6, 570L -3.6, 730S 1, 850S 0` };
// Các lỗ khoét ở giữa nở quanh nửa dưới thân bút lúc bút dựng lên, để mép vali không gãy khúc và góc đáy lùi khỏi nét mực.
const PHONG = "190L 1, 350S 1.15, 580L 1.15, 730G 1";
const NUA = [1, 2, 3, 4, 5], ho = (d) => [["but", 2.7], ...NUA.map((i) => [`ho${i}`, 2.6])].map(([p, w]) => den(p, d, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`)).join("") + den("dem", "M14.23 10.13L10.96 13.17L12.65 14.35L15.32 11.01z") + netDen("muc", VET, 2.9, AN);
const ve = (d) => vali({
  mep: [7.54303, 8.3075], ho: ho(d), hoN: ho(d),
  nen: "M9.63181 13.3379C9.73821 12.9668 9.93651 12.6299 10.208 12.3604L13.3662 9.20221C13.9785 8.58891 14.7949 8.25098 15.6641 8.25098C15.8631 8.25098 16.0583 8.23988 16.25 8.27448V6.5C16.25 5.395 15.355 4.5 14.25 4.5H3.75C2.645 4.5 1.75 5.395 1.75 6.5V13C1.75 14.105 2.645 15 3.75 15L9.04709 15.25L9.63181 13.3379Z",
  to: "M8.889 16l.912-2.646a2.25 2.25 0 0 1 .536-.857l3.162-3.162c.928-.926 2.33-1.165 3.5-.71V",
  toD: "M8.7271 16C8.7375 15.9639 8.7358 15.9263 8.748 15.8906L9.6689 13.2207C9.7793 12.9014 9.9628 12.6064 10.2021 12.3662L13.3662 9.2021C13.9785 8.5888 14.7949 8.2509 15.6641 8.2509C16.1339 8.2509 16.5848 8.3573 17 8.5451V",
}, (c, s) => (/fill/.test(s) ? mang("but", d, c) : (s === "outline" ? "" : mang("but", BUT, 2, 'opacity=".3"')) + net("but", BUT, c)));
export default {
  y: "Bút nhấc lên rồi kẻ một nét dài dưới góc vali, ngòi tì kéo vali ngả ra sau lăn theo tay viết, bút dừng thì quai chồm tới, bút rời đi để lại nét mực và vali lăn về",
  spec: spec(DUR, {
    but: COBUT, ...Object.fromEntries(NUA.map((i) => [`ho${i}`, { ...giuaDang(DUR, [12.8, 14.4], THAN, COBUT, i / 6), s: PHONG }])),
    // Miếng khoét dựng dần theo thân bút, san phẳng chỗ mép vali gãy khúc khi chỗ khuyết cũ và bút đã lệch góc nhau.
    dem: { o: "13.4 12.7", r: "170L 0, 440S -18, 555L -18, 720G 0", tx: "170L 0, 420S -.8, 555L -.8, 720G 0", ty: "170L 0, 420S -.8, 555L -.8, 720G 0" },
    // Bút rời đi, nét mực hoàn chỉnh nằm lại một lúc rồi mới cuộn về dưới ngòi đang đáp ở đầu nét và tắt khi đã bị ngòi che kín.
    muc: { o: "10.55 17.05", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 520O 0, 620L 0, 765G .985`, tx: "690L 0, 760G .2", ty: "690L 0, 760G -.28", op: `${T0 - 1}L 0, ${T0}L 1, 768L 1, 769L 0` },
    than: THAN,
    quai: { o: "9 4.75", up: "than", k: `${T0 + 15}L 0, 350S 9, 455S 5, 560S -8, 720S 4, 865S 0` },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries({ ...ve(BUTT), "fill-duo": ve(BUTD)["fill-duo"] }).map(([s, h]) => [s, net("muc", VET, 1, AN) + h])),
};
