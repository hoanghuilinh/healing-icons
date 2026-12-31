import { spec, net, mang, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const BUT = "M18.3945 21.2723L22.6095 17.0573C23.1301 16.5367 23.1301 15.6924 22.6095 15.1717L21.8284 14.3907C21.3077 13.87 20.4635 13.87 19.9428 14.3907L15.7279 18.6056L14.6668 22.3335L18.3945 21.2723Z";
const BUTT = "m23.1537,14.3048l-.4472-.4472c-.8803-.8821-2.4173-.8815-3.3001-.0007l-4.2149,4.2148c-.1075.1075-.1888.2376-.2383.3808l-1.2279,3.5612c-.1251.362-.0325.7631.2383 1.0332.1908.1908.446.2929.7071.2929.1093,0,.2195-.0176.3261-.0547l3.5612-1.2279c.1432-.0495.2735-.1308.3808-.2383l4.2148-4.2148c.4408-.4408.6836-1.0267.6836-1.6497,0-.6237-.2427-1.2096-.6835-1.6497Z";
// Tờ lịch của Fill Duo vẽ nguyên tấm, khoảng hở của bút và của nét mực khoét chỗ khuyết: bút đi tới đâu mép tờ lịch ôm tới đó. Phần góc dưới phải sau lưng bút luôn bỏ trống.
const TO = "M2 7.3333V18.3333A3.6667 3.6667 0 0 0 5.6667 22H14.9333L22 14.9333V7.3333Z";
// Ngòi kẻ một nét dài gần thẳng từ trái sang phải, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N, DUR] = [150, 495, 32, 900], n2 = (v) => +v.toFixed(3);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.5 * u + 0.5 * u * u * (3 - 2 * u);
  return { e, t: Math.round(T0 + (T1 - T0) * u), x: 14.1333 + 4.6667 * e, y: 22.7333 - 0.16 * Math.sin(Math.PI * e), r: 4 - 37 * Math.min(1, e * 1.1) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.5333, C = vet[N];
const VET = "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L");
const GOC = `${T0}L 0, ${vet.slice(1).map((v) => `${v.t}L ${n2(-3 * v.e)}`).join(", ")}, 540L -3, 735S 1, 860S 0`;
const COBUT = { tx: `${moc((v) => v.x - 14.6667)}, 525L ${n2(C.x - 14.6667)}, 735G -.4, 870G 0`, ty: `85O -1.0667, ${moc((v) => v.y - 22.3333)}, 525L ${n2(C.y - 22.3333)}, 700G 0`, r: `${moc((v) => v.r)}, 525L ${C.r}, 745G 1, 860G 0` };
const HO = `<path data-part="but" fill="#000" stroke="#000" stroke-width="4" stroke-linejoin="round" d="${BUTT}"/>` + netDen("muc", VET, 5.2, AN);
export default {
  y: "Bút nhấc lên rồi kẻ một nét dài ở góc lịch, ngòi tì kéo tờ lịch đu dần theo tay viết, bút rời đi để lại nét mực, tờ lịch buông về",
  spec: spec(DUR, {
    but: { o: "14.6667 22.3333", ...COBUT },
    // Bút rời đi, nét mực hoàn chỉnh nằm lại một lúc rồi mới cuộn về dưới ngòi đang đáp ở đầu nét và tắt khi đã bị ngòi che kín.
    muc: { o: "14.1333 22.7333", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 520O 0, 620L 0, 765G .985`, tx: "690L 0, 760G .44", ty: "690L 0, 760G -.3733", op: `${T0 - 1}L 0, ${T0}L 1, 768L 1, 769L 0` },
    ...treo(DUR, { goc: GOC }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(lich({ day: 10.8875, to: TO, ho: HO }, (c, s) => (/fill/.test(s) ? mang("but", BUTT, c) : (s === "outline" ? "" : mang("but", BUT, 2, 'opacity=".3"')) + net("but", BUT, c)))).map(([s, h]) => [s, net("muc", VET, 1, AN) + h])),
};
