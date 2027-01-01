import { spec, net, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { dodai } from "./link-2-slash.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veKhungTen } from "./arrow-back-to-bottom-left.mjs";
export const HUONG = [1, 1];
// Đường ray: vòng khung khép kín, đi từ đuôi (21 11.6667) lên trên, sang trái, xuống đáy, sang phải tới mũi. s là quãng đường tính từ đuôi lúc nghỉ.
// Sợi dây dài L0 trượt trên ray, mỗi đầu có quãng riêng. Ray viết trải dài hơn một vòng; nửa dây tính từ cọc M tới mũi (b) và từ cọc về đuôi (a), mỗi nửa dài ngắn bằng kênh d.
// Cọc phải nằm giữa dây, nên nửa đầu lượt dùng cọc M1, nửa sau cọc M2, đổi trong 1 ms lúc hai cặp trùng nhau.
const R = 2.6667, MUI = [18.9893, 17.656], X1 = 3, X2 = 21, Y1 = 5, Y2 = 17.6667, Q = (Math.PI / 2) * R, DO = 180 / Math.PI, n4 = (x) => +x.toFixed(4);
const RONG = X2 - X1 - 2 * R, CAO = Y2 - Y1 - 2 * R, LEN = 11.6667 - Y1 - R, P = 2 * (RONG + CAO) + 4 * Q, L0 = LEN + Q + RONG + Q + CAO + Q + MUI[0] - X1 - R;
// Các khúc của một vòng: [dài, x, y lúc đầu, hướng đi lúc đầu (độ, giảm dần), cong]
const KHUC = [[LEN, X2, 11.6667, -90], [Q, X2, Y1 + R, -90, 1], [RONG, X2 - R, Y1, -180], [Q, X1 + R, Y1, -180, 1], [CAO, X1, Y1 + R, -270], [Q, X1, Y2 - R, -270, 1], [RONG, X1 + R, Y2, -360], [Q, X2 - R, Y2, -360, 1], [CAO - LEN, X2, Y2 - R, -450]];
const CUOI = P + L0 - 1;
/** Chỗ và hướng (độ, giảm dần khi chạy tới) tại s. Từ đoạn đáy của vòng thứ hai trở đi thì đi thẳng, không ôm góc nữa. */
const tai = (s) => {
  const thang = P + LEN + 3 * Q + RONG + CAO; if (s >= thang) return [X1 + R + s - thang, Y2, -720];
  const v = Math.floor(s / P); let x = s - v * P;
  const [, a, b, h, cong] = KHUC.find(([d]) => x <= d + 1e-9 || ((x -= d), false)), c = Math.cos(h / DO), e = Math.sin(h / DO), w = cong ? x / R : 0, k = cong ? R * Math.sin(w) : x, m = cong ? R * (1 - Math.cos(w)) : 0;
  return [a + k * c + m * e, b + k * e - m * c, h - w * DO - v * 360];
};
/** Đường ray từ s = u tới v (u có thể lớn hơn v), cung chẻ nhỏ. */
const duong = (u, v) => { const n = Math.ceil(Math.abs(v - u) / 0.35), k = Array.from({ length: n + 1 }, (_, i) => tai(u + ((v - u) * i) / n)); let o = `M${n4(k[0][0])} ${n4(k[0][1])}`; for (let i = 1; i <= n; i++) { const thang = i < n && Math.abs(k[i][2] - k[i - 1][2]) < 1e-6 && Math.abs(k[i + 1][2] - k[i][2]) < 1e-6; if (!thang) o += `L${n4(k[i][0])} ${n4(k[i][1])}`; } return o; };
const M1 = L0 - 8, M2 = P + 7, LUI = -4.5, NUA = { a1: [M1, LUI], b1: [M1 - 0.05, P + 27], a2: [M2, 10], b2: [M2 - 0.05, CUOI + 10] };
// Đoạn phụ nằm ở phần không bao giờ vẽ tới, nới khung bao để mép nét thẳng không bị cắt răng cưa khi cả icon xoay.
const NOI = "L.4 2.4L23.6 20.3";
const RAY = Object.fromEntries(Object.entries(NUA).map(([k, [u, v]]) => [k, duong(u, v) + NOI])), DAI = Object.fromEntries(Object.entries(RAY).map(([k, d]) => [k, dodai(d)])), HUT = 0.3;
// Vào góc thì hãm, ra đoạn thẳng thì tăng tốc (khoảng 3,3 đơn vị hoặc 16 độ mỗi khung): bảng quãng đường từ u tới v theo phần thời gian đã qua (0 tới 1), để đầu mũi có đủ khung mà quay theo góc.
// Hướng mũi là trung bình có trọng số (nặng ở giữa) của hướng ray trong quãng NUAQ đơn vị mỗi phía, nên mũi ngả dần qua góc như xe vào cua.
const NUAQ = 5, gocQua = (s, lech) => { let q = 0, w = 0; for (let i = -12; i <= 12; i++) { const k = 13 - Math.abs(i); q += k * tai(s + lech + (i * NUAQ) / 13)[2]; w += k; } return q / w; };
const bang = (u, v, lech) => {
  const n = 240, d = (v - u) / n, o = [0];
  for (let i = 1; i <= n; i++) o.push(o[i - 1] + Math.hypot(d / 3.3, (gocQua(u + i * d, lech) - gocQua(u + i * d - d, lech)) / 16));
  return (x) => { if (x <= 0) return 0; if (x >= 1) return 1; const y = x * o[n], i = o.findIndex((z) => z >= y); return (i - 1 + (y - o[i - 1]) / (o[i] - o[i - 1])) / n; };
};
/** Phần thời gian đã qua: nhanh dần, đều tay, rồi chậm dần. */
const deu = (u, k = 0.2) => { const c = 1 / (1 - k); return u <= 0 ? 0 : u >= 1 ? 1 : u < k ? (c * u * u) / (2 * k) : u > 1 - k ? 1 - (c * (1 - u) ** 2) / (2 * k) : c * (u - k / 2); };
/** dau, duoi: [lúc bắt đầu, lúc xong] một vòng của mũi và của đuôi; dauThem, duoiThem: mấy đơn vị dọc ray cộng thêm (lấy đà trước vòng, quá đà sau vòng; giữa vòng tự nối hai mức ấy). ne: cả icon né sang phía đối diện với mũi để cánh không ra khỏi khung (đơn vị). canh: cánh cụp (âm là xoè), độ. lech: hướng mũi lấy theo ray ở trước (dương) hay sau mũi mấy đơn vị. */
export const chayVong = (dur, { dau, duoi, dauThem, duoiThem, ne, canh, lech = -1.5, root = {} }) => {
  const [ft, gt, N, C] = [dauThem, duoiThem, ne ?? "1L 0", canh].map((m) => doc("tx", m, dur)), op = yenDong(dur);
  const lui = ft(dau[0]), qua1 = ft(dau[1]), q = bang(L0 + lui, L0 + P + qua1, lech), noi = ([a, b], h) => (t) => (t <= a ? h(t) : t >= b ? P + h(t) : h(a) + (P + h(b) - h(a)) * q(deu((t - a) / (b - a)))), f = (t) => (t - dau[0]) / (dau[1] - dau[0]), b0 = noi(dau, ft), A = noi(duoi, gt), B = (t) => L0 + b0(t);
  let T = 0; while (A(T) < (M1 + M2 - L0) / 2) T += 0.5; T = (Math.round(T * 0.06) / 0.06);
  // Lúc chạy nhanh thì lấy mẫu dày để mũi không cắt góc.
  const day = []; for (let t = 0; t < dur; t += 1000 / 240) if (Math.abs(B(t + 4) - B(t)) > 0.12) day.push(+t.toFixed(2));
  // Trước khi lùi khỏi chỗ nghỉ thì mũi nằm trên đường thẳng; hướng mũi là trung bình một quãng quanh nó nên qua góc quay êm.
  const bat = L0 - (MUI[0] - (X2 - R));
  let daLui = false; const moc = []; for (let t = 0; t <= dur; t++) { if (B(t) < bat) daLui = true; moc.push(daLui); }
  const cho = (t) => { const b = B(t); return !moc[Math.min(dur, Math.round(t))] && b < P ? [X2 - R + b - bat, Y2] : tai(b); };
  const huong = (t) => { if (!moc[Math.min(dur, Math.round(t))]) return -360; return -360 + (gocQua(B(t), lech) + 360) * Math.min(1, Math.max(0, f(t) / 0.14)); };
  const qua = { op1: `0L 0, 1L 1, ${n4(T)}L 1, ${n4(T + 1)}L 0`, op2: `0L 0, ${n4(T)}L 0, ${n4(T + 1)}L 1, ${dur - 3}L 1, ${dur - 2}L 0` };
  const nua = (k, toi) => khung(dur, "12 12", undefined, (t) => { const [u, v] = NUA[k], w = Math.abs(toi(t) - u), e = Math.sign(v - u) * (toi(t) - u) > 0 ? w : 0; return { d: (1 - Math.min(DAI[k], e) / DAI[k]) / 1.01 }; }, day);
  const mui = (h) => ({ ...khung(dur, MUI.join(" "), undefined, (t) => { const [x, y] = cho(t); return { tx: x - MUI[0], ty: y - Y2, r: huong(t) + 360 + h * C(t) }; }, day), op: op.dong });
  return spec(dur, {
    root: { o: "12 12", ...(ne ? khung(dur, "12 12", undefined, (t) => { const [x, y] = cho(t), kep = (v) => Math.max(-1, Math.min(1, v)); return { tx: -N(t) * kep((x - 12) / 5.5), ty: -0.4 * N(t) * kep((y - 11.3) / 4) }; }) : {}), ...root },
    yen: { o: "12 12", op: op.yen }, nen: { o: "12 12" },
    a1: { ...nua("a1", A), op: qua.op1 }, b1: { ...nua("b1", (t) => B(t) - HUT), op: qua.op1 }, a2: { ...nua("a2", A), op: qua.op2 }, b2: { ...nua("b2", (t) => B(t) - HUT), op: qua.op2 },
    ca: mui(-1), cb: mui(1),
  }, { tron: true });
};
const goc = veKhungTen(HUONG, {
    fill: [
      "M18.3227 18.6667H5.6667c-2.0227 0-3.6667-1.644-3.6667-3.6667V7.6667c0-2.0227 1.644-3.6667 3.6667-3.6667H18.3333c2.0227 0 3.6667 1.644 3.6667 3.6667v4c0 .552-.448 1-1 1s-1-.448-1-1v-4c0-.9187-.748-1.6667-1.6667-1.6667H5.6667c-.9187 0-1.6667.748-1.6667 1.6667v7.3333c0 .9187.748 1.6667 1.6667 1.6667H18.3227c.552 0 1 .448 1 1s-.448 1-1 1Z",
      "M15 22.6467c-.256 0-.512-.0973-.7067-.2933-.3907-.3907-.3907-1.024 0-1.4147l3.2827-3.2827-3.2827-3.2827c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l3.9893 3.9893c.3907.3907.3907 1.024 0 1.4147l-3.9893 3.9907c-.1947.1947-.4507.2933-.7067.2933Z",
    ],
    duo: [
      "M18.3227 18.6667H5.6667C3.644 18.6667 2 17.0227 2 15V7.6667C2 5.644 3.644 4 5.6667 4H18.3333C20.356 4 22 5.644 22 7.6667V11.6667C22 12.2187 21.552 12.6667 21 12.6667 20.448 12.6667 20 12.2187 20 11.6667V7.6667C20 6.748 19.252 6 18.3333 6H5.6667C4.748 6 4 6.748 4 7.6667V15C4 15.9187 4.748 16.6667 5.6667 16.6667H18.3227C18.8747 16.6667 19.3227 17.1147 19.3227 17.6667 19.3227 18.2187 18.8747 18.6667 18.3227 18.6667Z",
      "M15 22.6467C14.744 22.6467 14.488 22.5493 14.2933 22.3533 13.9027 21.9627 13.9027 21.3293 14.2933 20.9387L17.576 17.656 14.2933 14.3733C13.9027 13.9827 13.9027 13.3493 14.2933 12.9587 14.684 12.568 15.3173 12.568 15.708 12.9587L19.6973 16.948C20.088 17.3387 20.088 17.972 19.6973 18.3627L15.708 22.3533C15.5133 22.548 15.256 22.6467 15 22.6467Z",
    ],
  });
/** Thay hai nét của khungTen bằng bốn nửa dây. Nửa chạy tới mũi cắt phẳng hai đầu (đầu kia đã có mũi che) để ở cọc chỉ chồng một đầu tròn, mép không đậm lên. */
const ray = (x) => x.replace(/<path [^>]*data-part="d[dt]"[^>]*\/>/g, (m) => (m.includes('data-part="dd"') ? Object.entries(RAY).map(([k, d]) => { const x = net(k, d, m.includes("data-color") ? 2 : 1, AN); return k[0] === "b" ? x.replace('linecap="round"', 'linecap="butt"') : x; }).join("") : "")).replace(/<path data-part="quet"[^>]*\/>/, "");
export default {
  y: "Mũi tên lùi lại đẩy đuôi dồn về sau, rồi cả sợi dây chạy như đoàn tàu trọn một vòng quanh đường ray khung, mũi cụp cánh lượn qua bốn góc, đuôi bám theo, lao quá góc dưới phải một chút rồi về đúng chỗ",
  spec: chayVong(1060, {
    dau: [165, 690], dauThem: "145S -2.8, 170L -2.8, 690S 2.6, 740L 2.6, 910S -.4, 1010S 0", duoi: [172, 712], duoiThem: "145S -1.6, 175L -1.6, 712S 1.5, 755L 1.5, 930S -.4, 1020S 0",
    lech: -2.2, ne: "165L 0, 260S 1.97, 610L 1.97, 720S 0", canh: "80S -3, 400S 10, 630L 10, 745S -5, 900S 0",
  }),
  ve: Object.fromEntries(Object.entries(goc).map(([k, x]) => [k, ray(x)])),
};
