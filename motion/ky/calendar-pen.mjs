import { spec, net, mang, AN } from "./_dung.mjs";
import { netDen, khung } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const BUT = "M13.7959 15.9542L16.9571 12.793C17.3476 12.4025 17.3476 11.7693 16.9571 11.3788L16.3713 10.793C15.9808 10.4025 15.3476 10.4025 14.9571 10.793L11.7959 13.9542L11.0001 16.7501L13.7959 15.9542Z";
const BUTT = "m17.3653,10.7286l-.3354-.3354c-.6602-.6616-1.813-.6611-2.4751-.0005l-3.1612,3.1611c-.0806.0806-.1416.1782-.1787.2856l-.9209,2.6709c-.0938.2715-.0244.5723.1787.7749.1431.1431.3345.2197.5303.2197.082,0,.1646-.0132.2446-.041l2.6709-.9209c.1074-.0371.2051-.0981.2856-.1787l3.1611-3.1611c.3306-.3306.5127-.77.5127-1.2373,0-.4678-.182-.9072-.5126-1.2373Z";
const TO = "m8.876,16.0205l.9209-2.6699c.1108-.3218.2964-.6177.5361-.8574l3.1611-3.1611c.5957-.5947,1.4331-.9351,2.2988-.9351.24,0,.476.0317.707.0823v-2.9792H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h4.5339c.0181-.1611.0381-.323.0921-.4795Z";
// Cùng động từ với file-pen: ngòi viết một gợn từ trái sang phải, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N, DUR] = [165, 540, 32, 900], n2 = (v) => +v.toFixed(3), SONG = 2 * Math.PI * 1.25;
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { e, t: Math.round(T0 + (T1 - T0) * u), x: 10.55 + 2.5 * e, y: 16.95 - 0.55 * (1 - Math.cos(SONG * e)), r: 4 - 28 * Math.min(1, e * 1.25) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.5, C = vet[N];
const VET = "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L");
const GOC = `${T0}L 0, ${vet.slice(1).map((v) => `${v.t}L ${n2(-2.2 * v.e - 0.9 * (1 - Math.cos(SONG * v.e)))}`).join(", ")}, 645L -3.1, 790S 1.2, 880S 0`;
const COBUT = { tx: `${moc((v) => v.x - 11)}, 612L ${n2(C.x - 11)}, 760G -.25, 870G 0`, ty: `90O -1.2, ${moc((v) => v.y - 16.75)}, 612L ${n2(C.y - 16.75)}, 690O -.55, 800G -.08, 870G 0`, r: `${moc((v) => v.r)}, 612L ${C.r}, 765G 1.5, 870G 0` };
// Hai khoảng hở nằm giữa chỗ khuyết sẵn của tờ lịch và bút, để mép tờ lịch liền một đường, không gãy bậc.
const [A, BX, BY, BR] = [GOC, COBUT.tx, COBUT.ty, COBUT.r].map((s) => doc(s, DUR));
const giua = (f) => khung(DUR, "11 16.75", undefined, (t) => { const a = (A(t) * Math.PI) / 180, x = 2 * Math.cos(a) - 13.5 * Math.sin(a) - 2, y = 2 * Math.sin(a) + 13.5 * Math.cos(a) - 13.5; return { r: A(t) + (BR(t) - A(t)) * f, tx: x + (BX(t) - x) * f, ty: y + (BY(t) - y) * f }; });
const hoBut = (p, w) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${w}" stroke-linejoin="round" d="${BUTT}"/>`;
const HO = hoBut("but", 2.8) + ["g1", "g2", "g3"].map((p) => hoBut(p, 2.75)).join("") + netDen("muc", VET, 3.3, AN);
export default {
  y: "Bút nhấc lên rồi ký một nét gợn ở góc lịch, ngòi tì kéo tờ lịch đu dần theo tay viết, nhấp nhô đúng nhịp nét gợn, bút nhấc đi thì tờ lịch buông về",
  spec: spec(DUR, {
    but: { o: "11 16.75", ...COBUT }, g1: giua(0.25), g2: giua(0.5), g3: giua(0.75),
    // Viết xong bút đứng yên cho nét mực rút hết vào dưới ngòi rồi mới tắt mực và nhấc bút.
    muc: { o: "11 16.5", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 604G -.98`, op: `${T0 - 1}L 0, ${T0}L 1, 609L 1, 610L 0` },
    ...treo(DUR, { goc: GOC }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(lich({ day: 8.1656, to: TO, ho: HO }, (c, s) => (/fill/.test(s) ? mang("but", BUTT, c) : (s === "outline" ? "" : mang("but", BUT, 2, 'opacity=".3"')) + net("but", BUT, c)))).map(([s, h]) => [s, net("muc", VET, 1, AN) + h])),
};
