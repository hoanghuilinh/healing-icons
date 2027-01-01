import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
// Góc giấy ở dưới phải là phần giấy lật qua nếp chéo x + y = 34. Nếp lùi vào (nep âm) thì góc cuộn to ra; venh dưới 1 là góc dựng lên một chút.
// Mọi nét chỉ dời, quay và dài ngắn dọc thân nên luôn đủ dày; các mảng co theo đúng phép lật.
const DO = 180 / Math.PI, tach = (m, n) => { const a = (m + n) / 2, b = (n - m) / 2, sx = Math.hypot(a, b); return { r: Math.atan2(b, a) * DO, k: Math.atan2(2 * a * b, a * a - b * b) * DO, sx, sy: (a * a - b * b) / sx }; };
const CHU = [["c1", "M7.6667 8.3333H16.3333"], ["c2", "M7.6667 12H10.6667", 12, 10.6667], ["c3", "M7.6667 15.6667H9.6667", 15.6667, 9.6667]];
const R = 1.3333, RAD = Math.PI / 180;
/** Các bộ phận của góc cuộn theo hai dãy mốc nep (từ -3,45 tới 0) và venh; a, b: lúc nếp rời chỗ và lúc về chỗ, ngoài quãng đó là nét gốc liền. */
export const cuon = (dur, nep, venh, a, b) => {
  const N = track("ty", nep, dur), V = track("s", venh, dur), up = "than";
  // Nếp sập rất nhanh ở cuối: lấy mẫu dày quanh lúc rời chỗ và lúc về chỗ để các khúc trùng khít nét gốc khi đổi.
  const dayDac = [a, a + 1, a + 4, a + 8, b - 24, b - 16, b - 12, b - 8, b - 5, b - 3, b - 1, b, b + 1], ve = (...k) => khung(...k, dayDac);
  // D: nếp lùi vào; A: đỉnh góc (chưa bo) nằm trên đường chéo; r: hai cạnh góc nghiêng đi bao nhiêu độ.
  const f = (g) => (t) => { const D = tai(N, t), v = tai(V, t), A = 17 + D / 2 - (v * (6.6667 - D)) / 2; return g(D, v, A, Math.atan2(20.3333 - A, 13.6667 + D - A) * DO - 90); };
  const an = (p) => ({ ...p, op: `0L 0, ${a}L 0, ${a + 1}L 1, ${b}L 1, ${b + 1}L 0` });
  const manh = (c) => f((D, v) => { const m = (c - D) / c; return { tx: D / 2, ty: D / 2, ...tach(m, m * v) }; });
  const chu = (y, x) => f((D, v, A) => { const E = 13.6667 + D, X = y > A ? E + ((20.3333 - y) / (20.3333 - A)) * (A - E) : A + (A - y) * 0.5; return { d: Math.max(0, (x - X + 2.85) / (x - 7.6667)) }; });
  // Cung bo ở đỉnh luôn tiếp tuyến với cả hai cạnh: cạnh nghiêng r độ thì mỗi nửa cung chỉ quay 45 - r độ (vẽ dư 15 độ cho hai nửa gối nhau), phần thừa ở phía đỉnh giấu đi.
  const canh = (h) => f((D, v, A, r) => {
    const e = R * Math.tan((45 - r) * RAD), dx = -Math.sin(r * RAD), dy = Math.cos(r * RAD), dai = Math.hypot(13.6667 + D - A, 20.2 - A) - e, x = A + dx * e, y = A + dy * e, p = h ? [y - 13.6667, x - 15] : [x - 13.6667, y - 15];
    const [tx, ty] = h ? [y - 15, x - 13.6667] : p;
    return { tx, ty, r: h ? -r : r, dai, an: (r * RAD * R) / 2.1963 };
  });
  const phan = (h, k) => (t) => { const { dai, an: z, ...q } = canh(h)(t); return k ? { ...q, [h ? "sx" : "sy"]: dai / 5.2 } : { ...q, d: Math.max(0, z) / 1.01 }; };
  const O1 = "13.6667 15", O2 = "15 13.6667";
  return {
    yen: { o: "12 12", up, op: `0L 1, ${a}L 1, ${a + 1}L 0, ${b}L 0, ${b + 1}L 1` }, vien: an({ o: "12 12", up }),
    day: an(ve(dur, "6.3333 20.3333", up, f((D) => ({ sx: 1 + D / 6.8955 })))), hong: an(ve(dur, "20.3333 6.3333", up, f((D) => ({ sy: 1 + D / 6.8955 })))),
    ca: an(ve(dur, "15 20", up, f((D) => ({ tx: D })))), cb: an(ve(dur, "20 15", up, f((D) => ({ ty: D })))),
    cheo: an(ve(dur, "17.3333 17.3333", up, f((D) => ({ tx: D / 2, ty: D / 2, ...tach(1 - (D * Math.SQRT2) / 6.276, 1) })))),
    ea: an(ve(dur, O1, up, phan(0, 1))), eb: an(ve(dur, O2, up, phan(1, 1))), da: an(ve(dur, O1, up, phan(0, 0))), db: an(ve(dur, O2, up, phan(1, 0))),
    ngoai: ve(dur, "17 17", up, f((D) => ({ tx: D / 2, ty: D / 2 }))),
    lat: ve(dur, "17 17", up, manh(6.6667)), latd: ve(dur, "17.3333 17.3333", up, manh(8)),
    c1: { o: "7.6667 8.3333", up }, ...Object.fromEntries(CHU.slice(1).map(([n, , y, x]) => [n, ve(dur, `7.6667 ${y}`, up, chu(y, x))])),
  };
};
const chu = (f) => CHU.map(([n, d]) => f(n, d)).join("");
const VUONG = "M6.3333 3.6667H17.6667a2.6667 2.6667 0 0 1 2.6667 2.6667V20.3333H6.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667z";
const VUONGD = "M6.3333 2.6667H17.6667a3.6667 3.6667 0 0 1 3.6667 3.6667V21.3333H6.3333a3.6667 3.6667 0 0 1-3.6667-3.6667V6.3333a3.6667 3.6667 0 0 1 3.6667-3.6667z";
// Các khúc cắt đầu phẳng, chỉ chồng nhau .6 đến .8 trên đoạn thẳng để chỗ nối không đậm lên.
const CUT = AN + ' style="stroke-linecap:butt"', khuc = (n, d) => net(n, d, 1, CUT);
const VIEN = khuc("vien", "M7.1333 20.3333H6.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667H17.6667a2.6667 2.6667 0 0 1 2.6667 2.6667V7.1333") + khuc("day", "M6.3333 20.3333H13.2288") + khuc("hong", "M20.3333 6.3333V13.2288")
  // Nếp gấp: hai cung bo ở hai đầu trượt theo mép giấy, đường chéo ở giữa dài ra.
  + khuc("ca", "M12.4288 20.3333H13.2288c.7072 0 1.3855-.281 1.8856-.7811l.42-.42") + khuc("cb", "M20.3333 12.4288V13.2288c0 .7072-.281 1.3855-.7811 1.8856l-.42.42") + khuc("cheo", "M15.1144 19.5522L19.5522 15.1144");
// Hai cạnh góc và hai nửa cung bo ở đỉnh góc (mỗi nửa vẽ từ cạnh lên đỉnh).
const CANH = khuc("ea", "M13.6667 15V20.2") + khuc("eb", "M15 13.6667H20.2") + khuc("da", "M13.6667 15.8V15A1.3333 1.3333 0 0 1 14.3333 13.8453") + khuc("db", "M15.8 13.6667H15A1.3333 1.3333 0 0 0 13.8453 14.3333");
// Lúc nghỉ là đúng nét gốc, lúc động đổi sang các khúc rời.
const YEN = net("yen", "m6.3333 3.6667h11.3333c1.4728 0 2.6667 1.1939 2.6667 2.6667v6.8955c0 .7072-.2809 1.3855-.7811 1.8856l-4.4379 4.4379c-.5001.5001-1.1784.7811-1.8856.7811h-6.8955c-1.4728 0-2.6667-1.1939-2.6667-2.6667V6.3333c0-1.4728 1.1939-2.6667 2.6667-2.6667Z") + net("yen", "m13.6667 20.1973v-5.1973c0-.736.5973-1.3333 1.3333-1.3333h5.2133");
const DAC = "m17.6667 2.6667H6.3333c-2.0221 0-3.6667 1.6445-3.6667 3.6667v11.3333c0 2.0221 1.6445 3.6667 3.6667 3.6667h6.8959c.9792 0 1.8997-.3815 2.5924-1.0743l4.4375-4.4375c.6927-.6927 1.0743-1.6133 1.0743-2.5931v-6.8952c0-2.0221-1.6445-3.6667-3.6667-3.6667Zm-8 14h-2c-.5521 0-1-.4479-1-1s.4479-1 1-1h2c.5521 0 1 .4479 1 1s-.4479 1-1 1Zm1-3.6667h-3c-.5521 0-1-.4479-1-1s.4479-1 1-1h3c.5521 0 1 .4479 1 1s-.4479 1-1 1Zm-3-3.6667c-.5521 0-1-.4479-1-1s.4479-1 1-1h8.6667c.5521 0 1 .4479 1 1s-.4479 1-1 1h-8.6667Zm11.1784 5.0743-4.4375 4.4375c-.1168.1172-.2627.1947-.4076.2719v-4.7835c0-.1836.1497-.3333.3333-.3333h4.7848c-.0768.1439-.1544.2888-.2731.4076Z";
const DACD = "m13.3333 15.6667c0-1.2864 1.0469-2.3333 2.3333-2.3333h5.6564c.0009-.0355.0103-.0691.0103-.1048v-6.8952c0-2.0221-1.6445-3.6667-3.6667-3.6667H6.3333c-2.0221 0-3.6667 1.6445-3.6667 3.6667v11.3333c0 2.0221 1.6445 3.6667 3.6667 3.6667h6.8959c.0355 0 .0689-.0091.1041-.0101v-5.6565Z";
const NGOAI = den("ngoai", "M44.66-10L-10 44.66L50 50z"), KHUYET = NGOAI + den("lat", "M13.6667 21V15a1.3333 1.3333 0 0 1 1.3333-1.3333H21z");
const DUR = 940;
export default {
  y: "Góc keo dưới phải bong lên, cuộn sâu vào giữa tờ và kéo cả tờ giấy nhấc theo, rồi được miết phẳng xuống",
  spec: spec(DUR, {
    than: { o: "4 4", r: "130O 1.5, 390O -5, 440L -5, 610F .9, 780G 0", s: "130O .97, 390O 1.03, 440L 1.03, 610F .96, 790G 1" },
    ...cuon(DUR, "126L 0, 390O -2.7, 440L -2.65, 606F 0", "126L 1, 330G .7, 450L .74, 606F 1", 126, 606),
  }, { tron: true }),
  ve: {
    outline: YEN + VIEN + CANH + chu((n, d) => net(n, d, 2)),
    "outline-duo": khoet(KHUYET, mang("than", VUONG, 2, 'opacity=".3"')) + YEN + VIEN + CANH + chu((n, d) => net(n, d)),
    fill: mang("yen", DAC) + khoet(NGOAI + den("lat", "M14 21V14.3333c0-.1836.1497-.3333.3333-.3333H21z") + chu((n, d) => netDen(n, d)), mang("vien", VUONG, 1, AN)) + VIEN,
    "fill-duo": mo(0.4, mang("yen", DACD, 2), khoet(den("latd", "M13.3333 34V15.6667a2.3333 2.3333 0 0 1 2.3333-2.3333H34V34z"), mang("vien", VUONGD, 2, AN))) + mang("latd", "m15.8216 20.2591 4.4375-4.4375c.6676-.6676 1.0373-1.5485 1.064-2.4883h-5.6564c-1.2864 0-2.3333 1.0469-2.3333 2.3333v5.6565c.9395-.0264 1.8207-.3965 2.4883-1.0641Z") + chu((n, d) => net(n, d)),
  },
};
