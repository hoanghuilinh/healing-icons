import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { kenh } from "./circle-dots.mjs";
import { doc } from "../ky-td/_td.mjs";
const so = (v) => +v.toFixed(4), R = 9.6667, RAD = Math.PI / 180, O = (a, r = R) => `${so(12 + r * Math.cos(a * RAD))} ${so(12 + r * Math.sin(a * RAD))}`;
// Nửa vòng liền đi từ đầu dưới (78,6 độ) lên đầu trên, rồi đầu trên chạy ngược kim đồng hồ tới khi gặp lại đầu dưới. H: quãng hở lúc nghỉ, độ.
const DAU = 78.6, H = 202.8;
const DAI = `M${O(DAU)}` + Array.from({ length: 36 }, (_, i) => `A${R} ${R} 0 0 0 ${O(DAU - 10 * (i + 1))}`).join("");
const CUNG = "M13.9133 2.5227c4.4227.888 7.7533 4.7933 7.7533 9.4773s-3.332 8.5907-7.756 9.4773";
// Bốn vạch theo thứ tự bị nuốt: [nét, góc của giữa vạch, quãng đầu cung phải đi để trùm kín vạch].
const VACH = [["M6.6493 3.948c1.0373-.6907 2.216-1.1867 3.4827-1.4333", 247.6, 45], ["M2.5053 10.1747c.2467-1.2907.7493-2.4893 1.4547-3.5427", 202.4, 90.3], ["M2.5053 13.8253c.2467 1.2907.7493 2.4893 1.4547 3.5427", 157.6, 135], ["M6.6493 20.052c1.0373.6907 2.216 1.1867 3.4827 1.4333", 112.4, 180.3]];
const TICH = "M7.6667 12.3333 10.6667 15.6667 16.3333 8.3333", DIA = `M${O(0)}A${R} ${R} 0 1 1 ${O(180)}A${R} ${R} 0 1 1 ${O(0)}Z`;
/** di: quãng đầu cung chạy thêm (độ, 0 là nghỉ, 202,8 là kín), mốc theo khung 60 Hz. Vạch ngả về phía đầu cung khi sắp bị nuốt (hut, độ), bị nhả thì trôi quá một chút (nha).
 * vang: bốn quãng vạch văng ra theo bán kính ngay khi đầu cung vừa lùi khỏi nó. vong, tich, root: kênh của vòng, dấu tích, cả icon. */
export const taiXong = (dur, { di, hut = 8, nha = 7, vang, vong, tich, root }) => {
  const F = doc("x", k60(di), dur), moc = (q, tu, den) => { let t = tu; for (; t < den && !((tu < den) && F(t) >= q); t++); return t; }, dinh = (() => { let b = 0; for (let t = 0; t <= dur; t++) if (F(t) > F(b)) b = t; return b; })();
  const ve = (q) => { let t = dur; while (t > dinh && F(t) < q) t--; return t; };
  const d = k60(di).replace(/ (-?[\d.]+)(?=,|$)/g, (_, v) => ` ${so((H - v) / 360 / 1.01)}`);
  const vach = Object.fromEntries(VACH.map(([, a, kin], i) => {
    const nuot = Math.round(moc(kin, 0, dinh)), gan = Math.round(moc(Math.max(2, kin - 26), 0, dinh)), bat = Math.round(ve(kin)), x = vang && ((b) => `${b}L 0, ${b + 75}O ${vang[i]}, ${Math.min(dur - 10, b + 190)}S -.1, ${dur}S 0`)(Math.round(ve(kin - 32)));
    const nh = (k) => x.replace(/ (-?[\d.]+)(?=,|$)/g, (_, v) => ` ${so(v * k)}`);
    const ket = Math.min(dur - 20, bat + 130);
    return [`c${i}`, { o: "12 12", r: `${Math.max(1, gan - 70)}L 0, ${gan}S ${hut}, ${nuot}L ${hut}, ${nuot + 2}L ${hut}, ${bat - 2}L ${hut}, ${ket}S ${-nha}, ${Math.min(dur, ket + 150)}S 0`, op: `0L 1, ${nuot}L 1, ${nuot + 1}L 0, ${bat}L 0, ${bat + 1}L 1`, ...(vong?.s ? { s: kenh(vong).s } : {}), ...(x ? { tx: nh(Math.cos(a * RAD)), ty: nh(Math.sin(a * RAD)) } : {}) }];
  }));
  return spec(dur, { ...(root ? { root: { o: "12 12", ...kenh(root) } } : {}),
    v: { o: "12 12", d: `0L ${so(H / 360 / 1.01)}, ${d}`.replace(/^0L [^,]+, (?=0)/, ""), op: `0L 0, 1L 0, 2L 1, ${dur - 3}L 1, ${dur - 2}L 0`, ...kenh(vong) },
    yen: { o: "12 12", op: `0L 1, 2L 1, 3L 0, ${dur - 5}L 0, ${dur - 4}L 1` }, nen: { o: "12 12", ...kenh(vong) }, ...vach, tich: { o: "10.6667 15.6667", ...kenh(tich) } }, { tron: true });
};
// Dấu tích và nửa vòng ở hai bản tô lấy đúng mảng của file gốc.
const TICHF = "M16.944 7.5427c-.436-.336-1.0653-.2573-1.4027.18l-4.9347 6.3853-2.1973-2.4427c-.3707-.4107-1.0013-.4427-1.4133-.0747-.4107.3693-.444 1.0013-.0747 1.4133l3 3.3333c.1907.2107.46.3307.744.3307.012 0 .0253 0 .0373 0 .296-.0107.572-.1533.7533-.388l5.6667-7.3333c.3373-.4373.2573-1.0653-.18-1.4027Z", CUNGF = "M14.1107 1.5427c-.54-.1067-1.068.2413-1.1773.784-.1093.5413.2427 1.068.784 1.1773 4.0267.808 6.9493 4.3827 6.9493 8.4973s-2.924 7.6893-6.952 8.4973c-.5413.1093-.892.636-.784 1.1773.0947.4747.5133.804.9787.804.0653 0 .132-.0067.1973-.02 4.9587-.9947 8.5587-5.3933 8.5587-10.4587S19.068 2.5373 14.1107 1.5427Z";
const dai = net("v", DAI, 1, AN), cung = net("yen", CUNG) + dai, cungF = mang("yen", CUNGF) + dai, vach = (c) => VACH.map(([p], i) => net(`c${i}`, p, c)).join("");
export const VE = {
  outline: vach(1) + cung + net("tich", TICH, 2), "outline-duo": mang("nen", DIA, 2, 'opacity=".3"') + vach(1) + cung + net("tich", TICH),
  fill: vach(1) + cungF + mang("tich", TICHF, 2), "fill-duo": mo(0.4, vach(2)) + cungF + mang("tich", TICHF),
};
export default {
  y: "Tải xong: đầu nửa vòng liền thụt lại lấy đà rồi vươn chạy ngược lên, nuốt từng vạch đứt cho tới khi vòng kín, trong lúc đó dấu tích bị nén thấp dần, vòng khép kín thì tích bật nẩy lên, rồi cung rút về nhả lại từng vạch",
  spec: taiXong(1000, {
    di: "7S -14, 8L -14, 31S 202.8, 38L 202.8, 53S -5, 60S 0",
    vong: { s: "29L 1, 31S .98, 35S 1.06, 37L 1.06, 45S .99, 53S 1" },
    tich: { ty: "29S .9, 31L .9, 37O -1.7, 39L -1.7, 46F .5, 54S 0", sy: "29S .84, 31L .84, 37O 1.04, 46F .93, 54S 1", r: "29S -4, 31L -4, 37O 5, 39L 5, 47S -2, 55S 0" },
  }),
  ve: VE,
};
