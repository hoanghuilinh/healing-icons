import { spec, net, AN, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { nguoiToc } from "./user-long-hair.mjs";
// Mỗi lọn tóc dài lúc động là một dây các đốt cứng nối nhau (SO: mỗi lọn mấy đốt), nên uốn sóng được mà nét luôn dày 2. Lúc nghỉ là nét liền của hình gốc.
const SO = { p: 7, t: 5, s: 7 }, DAI = 7.1, DO = 180 / Math.PI;
// Góc nghỉ của từng đốt, đo dọc theo cung gốc (0 là thẳng xuống, dương là ngả ra ngoài).
const diem = (u) => { const v = 1 - u; return [2 * u ** 3, 3 * v * v * u * 3.556 + 3 * v * u * u * 5.1107 + 6.6667 * u ** 3]; };
const NGHI = Object.fromEntries(["p", "t"].map((ten) => {
  const P = Array.from({ length: 401 }, (_, i) => diem(i / 400)), S = [0];
  for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const o = (s) => P[S.findIndex((x) => x >= s - 1e-6)], L = S.at(-1);
  const N = SO[ten];
  return [ten, Array.from({ length: N }, (_, i) => { const a = o((L * i) / N), b = o((L * (i + 1)) / N); return Math.atan2(b[0] - a[0], b[1] - a[1]) * DO; })];
}));
/** Hai lọn tóc bay theo gió thổi từ trái sang phải. gio: độ mạnh của gió (0 là lặng, âm là tóc chùng về phía gió), phap: biên độ vỗ sóng, phai và trai: [góc ở chân tóc, góc ở ngọn] lúc gió mạnh nhất (âm là chỉ về bên phải), gay: như vậy cho phần lọn trái bị thổi vòng sau gáy sang phải, daiG: phần đó dài mấy lần, tach: phần đó tách khỏi lọn phải bao nhiêu (0 là nằm trùng khít dưới lọn phải, chỉ hiện và tắt ở lúc 0), tre: ngọn trễ sau chân bao nhiêu ms, dai, daiT: lọn phải, lọn trái dài ngắn mấy lần. */
export const tocBay = (dur, { gio, phap, phai, trai, tre = 100, nhip = 215, dai = "0L 1", daiT = "0L 1", gay = [-20, -60], daiG = 0.86, tach = "300L 0, 430G 1, 585L 1, 700G 0" }) => {
  const G = track("tx", gio, dur), H = track("tx", phap, dur), K = track("sx", dai, dur), KT = track("sx", daiT, dur), TA = track("tx", tach, dur), [mo, dong] = [TA.find((m, i) => TA[i + 1][1] > 0)[0], TA.findLast((m, i) => TA[i - 1]?.[1] > 0)[0]],
    opG = `${mo - 1}L 0, ${mo}L 1, ${dong + 5}L 1, ${dong + 6}L 0`, op = `0L 0, 9L 0, 10L 1, ${dur - 11}L 1, ${dur - 10}L 0`;
  const gocRieng = (ten, i, t) => {
    const s = (i + 0.5) / SO[ten], ben = ten === "t" ? -1 : 1, c = { p: phai, t: trai, s: gay }[ten], w = tai(G, Math.max(0, t - tre * s)), nghi = ten === "s" ? 0 : -ben * NGHI[ten][i];
    return nghi * (1 - Math.max(0, w)) + (c[0] + (c[1] - c[0]) * s) * w + tai(H, t) * { p: 1, t: 0, s: 0.8 }[ten] * Math.sin(2 * Math.PI * (t / nhip - 0.75 * s - (ten === "s" ? 0.2 : 0))) * s;
  };
  // Phần sau gáy (s) đi từ chỗ trùng khít lọn phải (p) ra chỗ của nó rồi về lại, nên lúc hiện và lúc tắt đều khuất.
  const pha = (ten, a, b, t) => { const u = ten === "s" ? tai(TA, t) : 1; return a() * u + (u < 1 ? b() * (1 - u) : 0); };
  const goc = (ten, i, t) => pha(ten, () => gocRieng(ten, i, t), () => gocRieng("p", i, t), t);
  const dot = (ten, t) => (DAI / SO[ten]) * pha(ten, () => (ten === "s" ? daiG : tai(ten === "p" ? K : KT, t)), () => tai(K, t), t);
  const p = {};
  for (const [ten, ox] of [["p", 17], ["t", 7], ["s", 17]]) for (let i = 0; i < SO[ten]; i++) p[ten + i] = {
    ...khung(dur, `${ox} 9`, "dau", (t) => { let [x, y] = ten === "s" ? [-0.15 * tai(TA, t), 1.2 * tai(TA, t)] : [0, 0]; for (let j = 0; j < i; j++) { const a = goc(ten, j, t) / DO, DOT = dot(ten, t); x -= Math.sin(a) * DOT; y += Math.cos(a) * DOT; } return { tx: x, ty: y, r: goc(ten, i, t) }; }), op: ten === "s" ? opG : op,
  };
  return { ...p, yen: { o: "12 9", up: "dau", op: `0L 1, 10L 1, 11L 0, ${dur - 12}L 0, ${dur - 11}L 1` } };
};
// lui: bản Fill Duo vẽ lọn tóc sát vào trong hơn 0,67.
const lon = (lui = 0) => net("yen", `M${7 + lui} 9C${7 + lui} 12.556 ${7 + lui} 14.1107 ${5 + lui} 15.6667M${17 - lui} 9C${17 - lui} 12.556 ${17 - lui} 14.1107 ${19 - lui} 15.6667`)
  + [["s", 17 - lui], ["p", 17 - lui], ["t", 7 + lui]].map(([ten, x]) => Array.from({ length: SO[ten] }, (_, i) => net(ten + i, `M${x} 9v${(DAI / SO[ten]).toFixed(4)}`, 1, AN)).join("")).join("");
const V = nguoiToc([]);
export default {
  y: "Một cơn gió ập tới từ bên trái: người chúi đầu vào gió đứng trụ, lọn tóc bên phải bay ngang phần phật như lá cờ, lọn bên trái bị thổi vòng ra sau gáy, ló ra bay song song bên dưới, gió tắt thì hai lọn tóc rủ xuống như rèm",
  spec: spec(1000, {
    dau: { o: "12 14.6667", tx: "165G .5, 200L .5, 380G -1.7, 590L -1.7, 770G .2, 900G 0", ty: "140O -1.2, 760L -1.2, 920G 0", r: "165G 3, 200L 3, 380G -7, 590L -7, 770G .9, 900G 0" },
    mai: { o: "12 8.6667", up: "dau", tx: "165G .6, 200L .6, 380G -1.3, 590L -1.3, 770G .2, 900G 0" },
    vai: { o: "12 22.3333", r: "200L 0, 400G -3, 590L -3, 780G .8, 900G 0" },
    ...tocBay(1000, { gio: "150G -.16, 200L -.16, 405S 1, 590L 1, 770S -.05, 880S 0", phap: "240L 0, 410G 28, 560L 28, 740G 0", phai: [-34, -92], trai: [-4, -28], gay: [-10, -56], dai: "640L 1, 790G .9, 885L .9, 985G 1", daiT: "200L 1, 320O .3, 640L .3, 800G .9, 885L .9, 985G 1" }),
  }, { tron: true }),
  ve: { outline: V.outline + lon(), "outline-duo": V["outline-duo"] + lon(), fill: V.fill + lon(), "fill-duo": V["fill-duo"] + lon(0.6693) },
};
