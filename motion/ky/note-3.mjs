import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
// Góc giấy ở dưới phải là phần giấy lật qua nếp chéo x + y = 34. Nếp lùi vào (nep âm) thì góc cuộn to ra; venh dưới 1 là góc dựng lên một chút.
// Mọi nét chỉ dời, quay và dài ngắn dọc thân nên luôn đủ dày; các mảng co theo đúng phép lật.
const DO = 180 / Math.PI, tach = (m, n) => { const a = (m + n) / 2, b = (n - m) / 2, sx = Math.hypot(a, b); return { r: Math.atan2(b, a) * DO, k: Math.atan2(2 * a * b, a * a - b * b) * DO, sx, sy: (a * a - b * b) / sx }; };
const CHU = [["c1", "M7.6667 8.3333H16.3333"], ["c2", "M7.6667 12H10.6667", 12, 10.6667], ["c3", "M7.6667 15.6667H9.6667", 15.6667, 9.6667]];
/** Các bộ phận của góc cuộn theo hai dãy mốc nep (từ -3,45 tới .45) và venh. */
export const cuon = (dur, nep, venh) => {
  const N = track("ty", nep, dur), V = track("s", venh, dur), up = "than";
  const f = (g) => (t) => { const D = tai(N, t), v = tai(V, t), a = 17 + D / 2 - (v * (6.6667 - D)) / 2; return g(D, v, a, Math.atan2(20.3333 - a, 13.6667 + D - a) * DO - 90); };
  const op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`, an = (p) => ({ ...p, op });
  const manh = (goc, c) => f((D, v) => { const m = (c - D) / c; return { tx: D / 2, ty: D / 2, ...tach(m, m * v) }; });
  const chu = (y, x) => f((D, v, a) => { const E = 13.6667 + D, X = y > a ? E + ((20.3333 - y) / (20.3333 - a)) * (a - E) : a + (a - y) * 0.5; return { d: Math.min(0.97, Math.max(0, (x - X + 2.8) / (x - 7.6667))) }; });
  return {
    yen: { o: "12 12", up, op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, vien: an({ o: "12 12", up }),
    day: an(khung(dur, "12 20.3333", up, f((D) => ({ d: Math.max(0, -D / 6.8955) })))), hong: an(khung(dur, "20.3333 12", up, f((D) => ({ d: Math.max(0, -D / 6.8955) })))),
    ca: an(khung(dur, "15 20", up, f((D) => ({ tx: D })))), cb: an(khung(dur, "20 15", up, f((D) => ({ ty: D })))),
    ea: an(khung(dur, "13.6667 20.3333", up, f((D, v, a, r) => ({ tx: D, r })))), eb: an(khung(dur, "20.3333 13.6667", up, f((D, v, a, r) => ({ ty: D, r: -r })))),
    da: an(khung(dur, "13.6667 13.6667", up, f((D, v, a, r) => ({ tx: a - 13.6667, ty: a - 13.6667, r })))), db: an(khung(dur, "13.6667 13.6667", up, f((D, v, a, r) => ({ tx: a - 13.6667, ty: a - 13.6667, r: -r })))),
    ngoai: khung(dur, "17 17", up, f((D) => ({ tx: D / 2, ty: D / 2 }))),
    lat: khung(dur, "17 17", up, manh(17, 6.6667)), latd: khung(dur, "17.3333 17.3333", up, manh(17.3333, 8)),
    c1: { o: "7.6667 8.3333", up }, ...Object.fromEntries(CHU.slice(1).map(([n, , y, x]) => [n, khung(dur, `7.6667 ${y}`, up, chu(y, x))])),
  };
};
const chu = (f) => CHU.map(([n, d]) => f(n, d)).join("");
const VUONG = "M6.3333 3.6667H17.6667a2.6667 2.6667 0 0 1 2.6667 2.6667V20.3333H6.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667z";
const VUONGD = "M6.3333 2.6667H17.6667a3.6667 3.6667 0 0 1 3.6667 3.6667V21.3333H6.3333a3.6667 3.6667 0 0 1-3.6667-3.6667V6.3333a3.6667 3.6667 0 0 1 3.6667-3.6667z";
const VIEN = net("vien", "M6.3333 20.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667H17.6667a2.6667 2.6667 0 0 1 2.6667 2.6667", 1, AN) + net("day", "M6.3333 20.3333H13.2288", 1, AN) + net("hong", "M20.3333 6.3333V13.2288", 1, AN)
  // Nếp gấp: mỗi đầu mang cung bo và hơn nửa đường chéo, gối lên nhau ở giữa.
  + net("ca", "M12.0288 20.3333H13.2288c.7072 0 1.3855-.281 1.8856-.7811l3.96-3.96", 1, AN) + net("cb", "M20.3333 12.0288V13.2288c0 .7072-.281 1.3855-.7811 1.8856l-3.96 3.96", 1, AN);
  // Hai cạnh góc: khúc bám mép giấy và khúc bám đỉnh góc trượt trên nhau.
const CANH = net("ea", "M13.6667 20.1973V15", 1, AN) + net("eb", "M20.2133 13.6667H15", 1, AN) + net("da", "M14.0572 14.0572A1.3333 1.3333 0 0 0 13.6667 15V19.7", 1, AN) + net("db", "M14.0572 14.0572A1.3333 1.3333 0 0 1 15 13.6667H19.7", 1, AN);
// Lúc nghỉ là đúng nét gốc, lúc động đổi sang các khúc rời.
const YEN = net("yen", "m6.3333 3.6667h11.3333c1.4728 0 2.6667 1.1939 2.6667 2.6667v6.8955c0 .7072-.2809 1.3855-.7811 1.8856l-4.4379 4.4379c-.5001.5001-1.1784.7811-1.8856.7811h-6.8955c-1.4728 0-2.6667-1.1939-2.6667-2.6667V6.3333c0-1.4728 1.1939-2.6667 2.6667-2.6667Z") + net("yen", "m13.6667 20.1973v-5.1973c0-.736.5973-1.3333 1.3333-1.3333h5.2133");
const DAC = "m17.6667 2.6667H6.3333c-2.0221 0-3.6667 1.6445-3.6667 3.6667v11.3333c0 2.0221 1.6445 3.6667 3.6667 3.6667h6.8959c.9792 0 1.8997-.3815 2.5924-1.0743l4.4375-4.4375c.6927-.6927 1.0743-1.6133 1.0743-2.5931v-6.8952c0-2.0221-1.6445-3.6667-3.6667-3.6667Zm-8 14h-2c-.5521 0-1-.4479-1-1s.4479-1 1-1h2c.5521 0 1 .4479 1 1s-.4479 1-1 1Zm1-3.6667h-3c-.5521 0-1-.4479-1-1s.4479-1 1-1h3c.5521 0 1 .4479 1 1s-.4479 1-1 1Zm-3-3.6667c-.5521 0-1-.4479-1-1s.4479-1 1-1h8.6667c.5521 0 1 .4479 1 1s-.4479 1-1 1h-8.6667Zm11.1784 5.0743-4.4375 4.4375c-.1168.1172-.2627.1947-.4076.2719v-4.7835c0-.1836.1497-.3333.3333-.3333h4.7848c-.0768.1439-.1544.2888-.2731.4076Z";
const NGOAI = den("ngoai", "M44.66-10L-10 44.66L50 50z"), KHUYET = NGOAI + den("lat", "M13.6667 21V15a1.3333 1.3333 0 0 1 1.3333-1.3333H21z");
const DUR = 940;
export default {
  y: "Góc keo dưới phải bong lên, cuộn sâu vào giữa tờ và kéo cả tờ giấy nhấc theo, rồi được miết phẳng xuống",
  spec: spec(DUR, {
    than: { o: "4 4", r: "130O 1.5, 390O -5, 440L -5, 610F .9, 780G 0", s: "130O .98, 390O 1.03, 440L 1.03, 610F .97, 790G 1" },
    ...cuon(DUR, "130O .42, 390O -2.95, 440L -2.9, 610F .42, 680L .42, 840G 0", "130G 1, 330G .74, 450L .78, 610F 1"),
  }, { tron: true }),
  ve: {
    outline: YEN + VIEN + CANH + chu((n, d) => net(n, d, 2)),
    "outline-duo": khoet(KHUYET, mang("than", VUONG, 2, 'opacity=".3"')) + YEN + VIEN + CANH + chu((n, d) => net(n, d)),
    fill: mang("yen", DAC) + khoet(NGOAI + den("lat", "M14 21V14.3333c0-.1836.1497-.3333.3333-.3333H21z") + chu((n, d) => netDen(n, d)), mang("vien", VUONG, 1, AN)) + VIEN,
    "fill-duo": khoet(den("latd", "M13.3333 34V15.6667a2.3333 2.3333 0 0 1 2.3333-2.3333H34V34z"), mang("than", VUONGD, 2, 'opacity=".4"')) + mang("latd", "m15.8216 20.2591 4.4375-4.4375c.6676-.6676 1.0373-1.5485 1.064-2.4883h-5.6564c-1.2864 0-2.3333 1.0469-2.3333 2.3333v5.6565c.9395-.0264 1.8207-.3965 2.4883-1.0641Z") + chu((n, d) => net(n, d)),
  },
};
