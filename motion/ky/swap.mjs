import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { yenDong } from "./chats.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Hai đồng tiền đổi chỗ thật: tách rời nhau, đổi lớp lúc không chạm, rồi lướt qua mặt nhau =====
// Đồng a bắt đầu ở góc trên trái, b ở góc dưới phải, luôn đối xứng qua tâm. Đồng nằm dưới là hai nửa cung tính từ điểm xa nhất, ngắn lại theo khoảng cách thật nên khe quanh đồng nằm trên luôn đều và đầu nét luôn tròn.
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), R = 16 / 3, DO = 180 / Math.PI, G = 11 / 3, CA = "8.3333 8.3333", CB = "15.6667 15.6667";
const dia = (c, r) => { const [x, y] = c.split(" "); return `M${s(x - r)} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`; };
// Cung dài n khúc từ góc g, chẻ thành khúc 30 độ: Chromium vẽ hụt nét đứt trên cung dài.
const nua = (c, h, g, n) => { const [x, y] = c.split(" ").map(Number), f = (n) => `${+n.toFixed(2)}`.replace(/^(-?)0\./, "$1."); let u = x + R * Math.cos(g / DO), v = y + R * Math.sin(g / DO), d = `M${f(u)} ${f(v)}`; for (let i = 1; i <= n; i++) { const X = +f(x + R * Math.cos((g + h * i * 30) / DO) - u), Y = +f(y + R * Math.sin((g + h * i * 30) / DO) - v); d += `a5.33 5.33 0 0 ${h > 0 ? 1 : 0} ${f(X)} ${f(Y)}`; u += X; v += Y; } return d; };
// Mũi tên trên: đoạn ngang, khúc cong, đoạn dọc. Đầu và đuôi trượt dọc chính đường của nó, ngạnh xoay theo hướng đi.
const X0 = 15.6667, D1 = 0.6667, B = 10 / 3, D2 = D1 + (B * Math.PI) / 2, DAI = D2 + 2;
const tai = (u) => { if (u <= D1) return [X0 + u, 2.3333, 0]; if (u >= D2) return [19.6667, 5.6667 + u - D2, 90]; const g = (u - D1) / B; return [16.3333 + B * Math.sin(g), 5.6667 - B * Math.cos(g), g * DO]; };
// Mũi tên động là ba mảnh chồng nhau ở giữa khúc cong: thân chạy tới đầu, thân chạy về đuôi (nét đứt dài ngắn liền mạch) và ngạnh xoay quanh tâm khúc cong rồi trượt thẳng theo đoạn dọc.
const GIUA = (D1 + D2) / 2, DU = 1.1, CONG = "16.3333 5.6667", NGHI_TEN = "M15.6667 2.3333H16.3333A3.3333 3.3333 0 0 1 19.6667 5.6667V7.6667L22 5.3333";
const THAN = [`M18.69 3.31A3.3333 3.3333 0 0 1 19.6667 5.6667V${s(7.6667 + DU)}`, "M18.69 3.31A3.3333 3.3333 0 0 0 16.3333 2.3333H15.6667", "M19.6667 5.6667L22 3.3333"];
/** Đồng b vẽ ở chỗ đồng a rồi xoay nửa vòng quanh tâm khung, nên dùng chung chuyển động của a. */
const xoay = (k) => `<g data-lop="" transform="rotate(180 12 12)">${k}</g>`;
/** k: đồng a cách tâm bao nhiêu mỗi trục về phía trên trái (nghỉ 3,6667; xong -3,6667); p: a vòng ra phía trên phải; khe: bán kính né tính tới đầu nét (nghỉ 9,3333); doi: ms đổi lớp (lúc hai đồng rời hẳn); mat: [từ, đến] ms đổi ruột đặc rỗng; duoi, mui: hai đầu mũi tên trượt dọc đường; day: cả mũi tên dạt ra góc. Không dùng `root`: nửa kia xoay sẵn 180 độ nên root sẽ dời ngược. */
export const doiCho = (dur, { k, p, khe, doi, mat: [m0, m1], duoi, mui, day }) => {
  const [KA, PA, N, U, V, Y] = [k, p, khe, duoi, mui, day].map((m) => (m ? doc("tx", m, dur) : () => 0)), op = yenDong(dur), H = (t) => (t <= 0 ? 28 / 3 : N(t)), DM = [1, 2, doi, doi + 1, dur - 3, dur - 2], ka = (t) => (t <= 0 ? G : KA(t));
  const di = khung(dur, CA, undefined, (t) => ({ tx: G - ka(t) + PA(t), ty: G - ka(t) - PA(t) }), DM), goc = (t) => Math.atan2(-ka(t) - PA(t), -ka(t) + PA(t)) * DO;
  // Đồng b lúc nằm dưới: hai cung cùng mọc từ điểm luôn lộ ra (góc -45 độ, phía nó vòng qua), mỗi cung dài tới đúng mép khe bên mình.
  const mo_ = (t) => { const d = Math.sqrt(8) * Math.hypot(ka(t), PA(t)); return Math.acos(Math.max(-1, Math.min(1, (H(t) ** 2 - d * d - R * R) / (2 * d * R)))) * DO; }, cung = (f, dai) => ({ ...khung(dur, CA, "a", (t) => ({ d: (1 - Math.min(dai, f(t)) / dai) / 1.01 }), DM), op: op.dong });
  const at = (o, v) => ({ o, op: v }), tu = `0L 1, ${doi}L 1, ${doi + 1}L 0`, den_ = `0L 0, ${doi}L 0, ${doi + 1}L 1`, A = (x) => ({ up: "a", ...x }), ca = cung((t) => (t <= doi ? mo_(t) : 180), 180), cb = [1, -1].map((g) => cung((t) => (t > doi ? mo_(t) + g * (goc(t) + 45) : 270), 270));
  // Mũi tên trên chỉ vươn tới chỗ đồng a đã đi khỏi.
  const cham = (t, q) => { const c = [12 - ka(t) + PA(t), 12 - ka(t) - PA(t)], e = Y(t); let m = 99; for (const u of [0.5, 0.65, 0.8, 0.9, 1]) { const [x, y] = tai((DAI + q) * u); m = Math.min(m, Math.hypot(x + e - c[0], y - e - c[1])); } return m < 8.4; };
  const dau = (t) => { let q = V(t); while (t > 0 && q > -4 && cham(t, q)) q -= 0.02; return q; }, o = { op: op.dong };
  const F = {
    m0: { ...khung(dur, CONG, "t", (t) => ({ d: (DU - dau(t)) / (DAI + DU - GIUA) / 1.01 }), DM), ...o }, m1: { ...khung(dur, CONG, "t", (t) => ({ d: Math.max(0, U(t)) / GIUA / 1.01 }), DM), ...o },
    m2: { ...khung(dur, CONG, "t", (t) => { const u = DAI + dau(t) - D2; return { r: Math.min(0, u / B) * DO, ty: Math.max(0, u) }; }, DM), ...o },
  };
  const ten = (c) => { const x = net("yen", NGHI_TEN, c) + THAN.map((d, i) => net(`m${i}`, d, c, AN)).join(""); return x + xoay(x); };
  const cheA = (q) => den("cheA", dia(CA, q), AN);
  const vong = xoay(net("b1", nua(CA, 1, -45, 9), 1, AN) + net("b2", nua(CA, -1, -45, 9), 1, AN)) + net("a1", nua(CA, 1, -135, 6), 1, AN) + net("a1", nua(CA, -1, -135, 6), 1, AN);
  const yen = net("yen", "M13.3509 6.6361C12.6392 4.5299 10.6796 3 8.3333 3 5.388 3 3 5.388 3 8.3333 3 10.6797 4.5301 12.6393 6.636 13.3509") + net("yen", dia(CB, R));
  return {
    spec: spec(dur, {
      ...nhe({ a: di, a1: ca, b1: cb[0], b2: cb[1], ...F }), yen: at("12 12", op.yen), t: { o: "12 12", ...(day ? { tx: day, ty: day.split(", ").map((m) => { const [u, v] = m.split(" "); return `${u} ${-v}`; }).join(", ") } : {}) }, 
      cheA: A(at(CA, den_)), sa: A(at(CA, `0L 0, ${m0}L 0, ${m1}S 1`)), sb: A(at(CA, `0L 1, ${m0}L 1, ${m1}S 0`)),
      la: A({ o: CA, s: `${m0}L 1, ${m1}S .01, ${m1 + 1}L 0` }), lb: A({ o: CA, op: `0L 0, ${m0}L 0, ${m0 + 1}L 1`, s: `0L .01, ${m0}L .01, ${m1}S 1` }),
      canB: A(at(CA, den_)), da: A(at(CA, `0L 1, ${m0}L 1, ${m1}S 0`)), db: A(at(CA, `0L 0, ${m0}L 0, ${m1}S 1`)), na: A(at(CA, `0L 0, ${doi}L 0, ${doi + 1}L 1`)), nb: A(at(CA, `0L 1, ${m1 + 1}L 1, ${m1 + 2}L 0`)), biteB: A(at(CA, tu)),
    }, { tron: true }),
    ve: {
      outline: yen + vong + ten(2),
      "outline-duo": mo(0.3, khoet(cheA(7.6), xoay(mang("sb", dia(CA, R), 2))), mang("sa", dia(CA, R), 2, AN)) + yen + vong + ten(1),
      fill: khoet(cheA(7.6) + xoay(den("lb", dia(CA, 5.4), AN)), xoay(mang("na", dia(CA, 5.3), 1, AN))) + xoay(mang("biteB", dia(CA, 19 / 3))) + khoet(den("la", dia(CA, 5)), mang("na", dia(CA, 19 / 3), 1, AN), "a") + yen.split("/>")[0] + "/>" + vong + ten(2),
      "fill-duo": mo(0.4, mang("na", dia(CA, 19 / 3), 2, AN), khoet(den("canB", dia(CA, 19 / 3), AN), xoay(mang("nb", dia(CA, 19 / 3), 2)), "n")) + khoet(den("canB", dia(CA, 19 / 3), AN), xoay(mang("db", dia(CA, 19 / 3), 1, AN)), "b") + khoet(xoay(den("biteB", dia(CA, 19 / 3))), mang("da", dia(CA, 19 / 3)), "a") + ten(1),
    },
  };
};
export default {
  y: "Đổi tiền: hai đồng tiền tách khỏi nhau lấy đà, mũi tên rụt lại nhường đường, rồi hai đồng lướt chéo qua mặt nhau, đồng này lách trước che đồng kia, sang hẳn chỗ của nhau thì hai mũi tên vọt ra theo sau lưng, trượt quá một chút rồi nằm yên",
  ...doiCho(940, {
    k: "0L 3.6667, 150S 5.05, 172L 5.05, 430S -4.5, 465L -4.5, 690S -3.5, 830S -3.6667", p: "172L 0, 300S 1.4, 430S 0", khe: "0L 9.3333, 140S 8.15, 470L 8.15, 660S 9.3333", doi: 161, mat: [268, 332],
    duoi: "150L 0, 225S 1.3, 480L 1.3, 560O 2.5, 740S 0", mui: "165S -2.2, 340L -2.2, 500O .7, 560L .7, 730S -.3, 850S 0",
  }),
};
