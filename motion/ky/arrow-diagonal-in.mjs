import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung: mũi tên hai cánh có thân thẳng, bất kỳ hướng nào (arrow-diagonal-in, -2, arrow-door-in, -2) =====
// Đầu tên và đuôi thân có quãng đi riêng nên thân dài ngắn thật, nét luôn dày 2; hai cánh cụp quanh chóp, cả mũi tên nghiêng quanh chóp. Thân lúc nghỉ là `cany`, lúc động là `can` (nét dài hơn DU đơn vị ở phía đuôi).
const DU = 14, DO = 180 / Math.PI, so = (n) => +n.toFixed(4);
/** T: { chop: [x, y], canh: [[x, y], [x, y]], duoi: [x, y] } là hình lúc nghỉ. */
const do_ = ({ chop: [x, y], duoi: [a, b] }) => { const l = Math.hypot(x - a, y - b); return { l, u: [(x - a) / l, (y - b) / l] }; };
/** moc: mui, duoi (quãng đầu tên và đuôi đi tới, dọc hướng chỉ); lech (dạt ngang, dương là bên phải của hướng chỉ); cup (hai cánh gập về thân, độ); nghieng (độ). Trả về bộ phận cung, canhA, canhB, can, cany. */
export const tenKeo = (dur, T, moc) => {
  const { l, u: [a, b] } = do_(T), [x, y] = T.chop, K = Object.fromEntries(["mui", "duoi", "lech", "cup", "nghieng"].map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])), op = yenDong(dur), o = `${x} ${y}`, DOI = [1, 2, dur - 3, dur - 2]; // mốc đổi thân nghỉ và thân động
  const cho = (t) => ({ tx: a * K.mui(t) - b * K.lech(t), ty: b * K.mui(t) + a * K.lech(t), r: K.nghieng(t) });
  const canh = ([p, q]) => { const h = Math.sign((p - x) * -b + (q - y) * a); return khung(dur, o, undefined, (t) => { const c = cho(t); return { ...c, r: c.r + h * K.cup(t) }; }, DOI); };
  return {
    canhA: canh(T.canh[0]), canhB: canh(T.canh[1]), chop: khung(dur, o, undefined, cho, DOI), cany: { o, op: op.yen },
    can: { ...khung(dur, o, undefined, (t) => ({ ...cho(t), d: (1 - (l + K.mui(t) - K.duoi(t)) / (l + DU)) / 1.01 }), DOI), op: op.dong },
  };
};
/** Bốn nét của mũi tên, màu c; ve: hàm vẽ một nét (mặc định net), dùng để vẽ khoảng hở trong mặt nạ. */
export const veTen = (T, c = 1, ve = (part, d, them = "") => net(part, d, c, them)) => {
  const { u: [a, b] } = do_(T), [x, y] = T.chop, [p, q] = T.duoi;
  return T.canh.map((e, i) => ve(i ? "canhB" : "canhA", `M${x} ${y}L${e.join(" ")}`)).join("") + ve("cany", `M${x} ${y}L${p} ${q}`) + ve("can", `M${x} ${y}L${so(p - a * DU)} ${so(q - b * DU)}`, AN);
};
/** Khung vuông khuyết một góc có mũi tên lao vào. T: mũi tên; net_: viền hở; nen: tấm nền lấp kín góc khuyết; khoi: khối tô lấp kín; goc: vùng khuyết [nền Outline Duo, bản tô], đi theo đầu tên. */
export const veGoc = (T, { net_, nen, khoi, goc: [g1, g2] }) => ({
  outline: net("khung", net_) + veTen(T, 2),
  "outline-duo": khoet(den("chop", g1), mang("khung", nen, 2, 'opacity=".3"'), "n") + net("khung", net_) + veTen(T, 1),
  fill: khoet(den("chop", g2), mang("khung", khoi), "f") + veTen(T, 2),
  "fill-duo": khoet(den("chop", g2), mang("khung", khoi, 2, 'opacity=".4"'), "f") + veTen(T, 1),
});
// ===== arrow-diagonal-in =====
export const TEN = { chop: [9.6667, 9.6667], canh: [[9.6667, 3.6667], [3.6667, 9.6667]], duoi: [2.3333, 2.3333] };
const DUR = 860;
export default {
  y: "Mũi tên co đầu về sát góc ngoài lấy đà rồi cả thân lao chéo qua góc khuyết, thúc sâu vào lòng khung, khung bị hất giật lùi về góc xa rồi dội lại hất mũi tên bật ra",
  spec: spec(DUR, {
    ...tenKeo(DUR, TEN, {
      mui: "170S -2.4, 205L -2.4, 345F 6.6, 385O 7.6, 440L 7.6, 640G -.9, 790G 0", duoi: "215L 0, 370F 5.2, 430O 6.8, 460L 6.8, 670G -.2, 800G 0",
    }),
    khung: { o: "12 12", tx: "170S -.35, 215L -.35, 322L -.2, 405O 2.3, 445L 2.3, 620G -.7, 770G 0", ty: "170S -.35, 215L -.35, 322L -.2, 405O 2.3, 445L 2.3, 620G -.7, 770G 0" },
  }, { tron: true }),
  ve: veGoc(TEN, {
    net_: "M13.6667 3.6667h4c1.4733 0 2.6667 1.1933 2.6667 2.6667V17.6667c0 1.4733-1.1933 2.6667-2.6667 2.6667H6.3333c-1.4733 0-2.6667-1.1933-2.6667-2.6667v-4",
    nen: "M4 4V17.44C4 18.8539 5.1461 20 6.56 20H17.44C18.8539 20 20 18.8539 20 17.44V6.56C20 5.1461 18.8539 4 17.44 4Z",
    khoi: "M6.3333 21.3333H17.6667C19.6893 21.3333 21.3333 19.6893 21.3333 17.6667V6.3333C21.3333 4.3107 19.6893 2.6667 17.6667 2.6667H2.6667V17.6667C2.6667 19.6893 4.3107 21.3333 6.3333 21.3333Z",
    goc: ["M-20-20H9.6667V9.6667H-20Z", "M-20-20H12.6667V9.6667C12.6667 11.3213 11.32 12.6667 9.6667 12.6667H-20Z"],
  }),
};
