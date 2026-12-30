import { spec, net, mang, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const BUT = "M13.7959 15.9542L16.9571 12.793C17.3476 12.4025 17.3476 11.7693 16.9571 11.3788L16.3713 10.793C15.9808 10.4025 15.3476 10.4025 14.9571 10.793L11.7959 13.9542L11.0001 16.7501L13.7959 15.9542Z";
const BUTT = "m17.3653,10.7286l-.3354-.3354c-.6602-.6616-1.813-.6611-2.4751-.0005l-3.1612,3.1611c-.0806.0806-.1416.1782-.1787.2856l-.9209,2.6709c-.0938.2715-.0244.5723.1787.7749.1431.1431.3345.2197.5303.2197.082,0,.1646-.0132.2446-.041l2.6709-.9209c.1074-.0371.2051-.0981.2856-.1787l3.1611-3.1611c.3306-.3306.5127-.77.5127-1.2373,0-.4678-.182-.9072-.5126-1.2373Z";
// Tờ lịch của Fill Duo vẽ nguyên tấm, khoảng hở của bút và của nét mực khoét chỗ khuyết: bút đi tới đâu mép tờ lịch ôm tới đó. Phần góc dưới phải sau lưng bút luôn bỏ trống.
const TO = "M1.5 5.5V13.75A2.75 2.75 0 0 0 4.25 16.5H11.2L16.5 11.2V5.5Z";
// Ngòi kẻ một nét dài gần thẳng từ trái sang phải, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N, DUR] = [150, 495, 32, 900], n2 = (v) => +v.toFixed(3);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.5 * u + 0.5 * u * u * (3 - 2 * u);
  return { e, t: Math.round(T0 + (T1 - T0) * u), x: 10.6 + 3.5 * e, y: 17.05 - 0.12 * Math.sin(Math.PI * e), r: 4 - 37 * Math.min(1, e * 1.1) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.4, C = vet[N];
const VET = "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L");
const GOC = `${T0}L 0, ${vet.slice(1).map((v) => `${v.t}L ${n2(-3 * v.e)}`).join(", ")}, 540L -3, 735S 1, 860S 0`;
const COBUT = { tx: `${moc((v) => v.x - 11)}, 525L ${n2(C.x - 11)}, 735G -.3, 870G 0`, ty: `85O -.8, ${moc((v) => v.y - 16.75)}, 525L ${n2(C.y - 16.75)}, 700G 0`, r: `${moc((v) => v.r)}, 525L ${C.r}, 745G 1, 860G 0` };
const HO = `<path data-part="but" fill="#000" stroke="#000" stroke-width="3" stroke-linejoin="round" d="${BUTT}"/>` + netDen("muc", VET, 3.9, AN);
export default {
  y: "Bút nhấc lên rồi kẻ một nét dài ở góc lịch, ngòi tì kéo tờ lịch đu dần theo tay viết, bút rời đi để lại nét mực, tờ lịch buông về",
  spec: spec(DUR, {
    but: { o: "11 16.75", ...COBUT },
    // Bút rời đi, nét mực hoàn chỉnh nằm lại một lúc rồi mới cuộn về dưới ngòi đang đáp ở đầu nét và tắt khi đã bị ngòi che kín.
    muc: { o: "10.6 17.05", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 520O 0, 620L 0, 765G .985`, tx: "690L 0, 760G .33", ty: "690L 0, 760G -.28", op: `${T0 - 1}L 0, ${T0}L 1, 768L 1, 769L 0` },
    ...treo(DUR, { goc: GOC }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(lich({ day: 8.1656, to: TO, ho: HO }, (c, s) => (/fill/.test(s) ? mang("but", BUTT, c) : (s === "outline" ? "" : mang("but", BUT, 2, 'opacity=".3"')) + net("but", BUT, c)))).map(([s, h]) => [s, net("muc", VET, 1, AN) + h])),
};
