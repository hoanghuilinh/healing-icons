import { spec, net, mang, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { giuaDang } from "./suitcase-plus.mjs";
const BUT = "M18.3945 21.2724L22.6095 17.0575C23.1301 16.5368 23.1301 15.6924 22.6095 15.1717L21.8284 14.3908C21.3077 13.8701 20.4635 13.8701 19.9428 14.3908L15.7279 18.6057L14.6668 22.3336L18.3945 21.2724Z";
// Fill: hình đã chuẩn hoá của web; Fill Duo: hình gốc.
const BUTT = "M23.16 14.3107l-.2253-.224-.2227-.224c-.88-.8827-2.4173-.8813-3.3 0l-4.2147 4.2133a1 1 0 0 0-.24.3813l-1.2267 3.5613a.9987.9987 0 0 0 1.272 1.272l3.56-1.228a1 1 0 0 0 .3813-.2387l4.2147-4.2133c.44-.4427.684-1.0267.684-1.6507s-.2427-1.2093-.684-1.6507";
const BUTD = "m22.9831,14.1315l-.4479-.4479c-.9088-.9101-2.3907-.9101-3.2995,0l-4.2148,4.2148c-.1068.1075-.1888.2376-.2383.3808l-1.2279,3.5612c-.1251.362-.0325.7631.2383 1.0332.1901.1908.4467.2929.7071.2929.1093,0,.2188-.0176.3255-.0547l3.5612-1.2279c.1445-.0495.2748-.1308.3815-.2383l4.2148-4.2148c.4415-.4408.6836-1.0267.6836-1.6497,0-.6237-.2435-1.2096-.6836-1.6497Z";
// Cùng động từ với calendar-pen: ngòi kẻ một nét dài gần thẳng từ trái sang phải, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N, DUR] = [150, 495, 32, 900], n2 = (v) => +v.toFixed(4);
// Góc nghiêng của bút ở mỗi lúc: dựng lên vừa đủ để đuôi bút còn cách mép phải khung một chút.
const DUOI = [[16.9571, 12.7931], [17.25, 12.086], [16.9571, 11.3788], [16.3713, 10.7931]];
const dung = (x) => { let r = 4; while (Math.max(...DUOI.map(([a, b]) => { const g = (r * Math.PI) / 180; return x + (a - 11) * Math.cos(g) - (b - 16.75) * Math.sin(g); })) > 17.02) r -= 0.1; return r; };
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.5 * u + 0.5 * u * u * (3 - 2 * u);
  return { e, t: Math.round(T0 + (T1 - T0) * u), x: 14.0667 + 4.2 * e, y: 22.7333 - 0.16 * Math.sin(Math.PI * e), r: dung(10.55 + 3.15 * e) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.5333, C = vet[N];
const VET = "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L");
const COBUT = { o: "14.6667 22.3333", tx: `${moc((v) => v.x - 14.6667)}, 505L ${n2(C.x - 14.6667)}, 735G -.4, 870G 0`, ty: `85O -1.0667, ${moc((v) => v.y - 22.3333)}, 505L ${n2(C.y - 22.3333)}, 615G -.2, 735G 0`, r: `${moc((v) => v.r)}, 505L ${C.r}, 745G 1, 860G 0` };
// Vali bị ngòi bút kéo lăn theo sang phải, thân ngả về sau; bút dừng thì quai còn đà chồm tới, bút nhả thì vali lăn về.
const THAN = { o: "12 21.3333", tx: `${T0}L 0, ${T1}S 1.1333, 570L 1.1333, 735S -.3333, 850S 0`, r: `${T0}L 0, 345S -4, ${T1}S -3.6, 570L -3.6, 730S 1, 850S 0` };
// Các lỗ khoét ở giữa nở quanh nửa dưới thân bút lúc bút dựng lên, để mép vali không gãy khúc và góc đáy lùi khỏi nét mực.
const PHONG = "190L 1, 350S 1.15, 580L 1.15, 730G 1";
const NUA = [1, 2, 3, 4, 5], ho = (d) => [["but", 3.6], ...NUA.map((i) => [`ho${i}`, 3.4667])].map(([p, w]) => den(p, d, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`)).join("") + den("dem", "M18.9733 13.5067L14.6133 17.56L16.8667 19.1333L20.4267 14.68z") + netDen("muc", VET, 3.8667, AN);
const ve = (d) => vali({
  mep: [10.0574, 11.0767], ho: ho(d), hoN: ho(d),
  nen: "M12.8424 17.7839C12.9843 17.2891 13.2487 16.8399 13.6107 16.4805L17.8216 12.2696C18.638 11.4519 19.7265 11.0013 20.8855 11.0013C21.1508 11.0013 21.4111 10.9865 21.6667 11.0326V8.6667C21.6667 7.1933 20.4733 6 19 6H5C3.5267 6 2.3333 7.1933 2.3333 8.6667V17.3333C2.3333 18.8067 3.5267 20 5 20L12.0628 20.3333L12.8424 17.7839Z",
  to: "M11.852 21.3333l1.216-3.528a3 3 0 0 1 .7147-1.1427l4.216-4.216c1.2373-1.2347 3.1067-1.5533 4.6667-.9467V",
  toD: "M11.6361 21.3333C11.65 21.2852 11.6477 21.2351 11.664 21.1875L12.8919 17.6276C13.0391 17.2019 13.2837 16.8085 13.6028 16.4883L17.8216 12.2695C18.638 11.4517 19.7265 11.0012 20.8855 11.0012C21.5119 11.0012 22.1131 11.1431 22.6667 11.3935V",
}, (c, s) => (/fill/.test(s) ? mang("but", d, c) : (s === "outline" ? "" : mang("but", BUT, 2, 'opacity=".3"')) + net("but", BUT, c)));
export default {
  y: "Bút nhấc lên rồi kẻ một nét dài dưới góc vali, ngòi tì kéo vali ngả ra sau lăn theo tay viết, bút dừng thì quai chồm tới, bút rời đi để lại nét mực và vali lăn về",
  spec: spec(DUR, {
    but: COBUT, ...Object.fromEntries(NUA.map((i) => [`ho${i}`, { ...giuaDang(DUR, [17.0667, 19.2], THAN, COBUT, i / 6), s: PHONG }])),
    // Miếng khoét dựng dần theo thân bút, san phẳng chỗ mép vali gãy khúc khi chỗ khuyết cũ và bút đã lệch góc nhau.
    dem: { o: "17.8667 16.9333", r: "170L 0, 440S -18, 555L -18, 720G 0", tx: "170L 0, 420S -1.0667, 555L -1.0667, 720G 0", ty: "170L 0, 420S -1.0667, 555L -1.0667, 720G 0" },
    // Bút rời đi, nét mực hoàn chỉnh nằm lại một lúc rồi mới cuộn về dưới ngòi đang đáp ở đầu nét và tắt khi đã bị ngòi che kín.
    muc: { o: "14.0667 22.7333", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 520O 0, 620L 0, 765G .985`, tx: "690L 0, 760G .2667", ty: "690L 0, 760G -.3733", op: `${T0 - 1}L 0, ${T0}L 1, 768L 1, 769L 0` },
    than: THAN,
    quai: { o: "12 6.3333", up: "than", k: `${T0 + 15}L 0, 350S 9, 455S 5, 560S -8, 720S 4, 865S 0` },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries({ ...ve(BUTT), "fill-duo": ve(BUTD)["fill-duo"] }).map(([s, h]) => [s, net("muc", VET, 1, AN) + h])),
};
