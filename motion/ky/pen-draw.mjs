import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { DU, daiDu, mauDuong, cach, yenDong } from "./chats.mjs";
import { khung, tai } from "./file.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
const BUT = "m9.6667 14.3333 4.2113-1.6317 4.7277-6.8221c.7053-1.0347.4387-2.4467-.596-3.152h0c-1.0347-.7053-2.4467-.4387-3.152.596l-4.7277 6.8221-.4633 4.1876Z";
const BUTT = "m19.8541 3.8177c-.1459-.7708-.5827-1.4381-1.2305-1.8796-1.336-.9115-3.1673-.5657-4.0703.7597l-5.2005 7.2949c-.0657.0924-.1075.2005-.1197.3132l-.4629 4.1875c-.0253.2317.0716.4603.2565.6023.1185.0912.2617.138.4063.138.0813 0 .1628-.0149.2409-.0449l4.2109-1.6315c.1211-.0469.2265-.1289.3021-.2351l5.2083-7.306c.4415-.6477.6041-1.4284.4589-2.1985Z";
// Vòng trứng chia bốn khúc, mỗi khúc chạy từ hông vòng ra: lên miệng (nơi thân bút gác qua) và xuống đáy. Khúc đáy trái dài thêm một đoạn luồn dưới nửa phải để mực có chỗ chạy.
const TRAI = "M14.0861 4.4177C10.6197 3.0026 5.3886 2.4076 3.1666 6.6666C0.4593 11.8557 4.8333 17.9999 9.3333 19.9999", PHAI = "M17.9425 6.8575C20.3955 9.076 22.4748 12.4787 21.25 16C19.9341 19.7833 15.0556 18.4722 13.3333 17.3333";
const TT = "M3.1666 6.6666C5.3886 2.4076 10.6197 3.0026 14.0861 4.4177", TD = "M3.1666 6.6666C0.4593 11.8557 4.8333 17.9999 9.3333 19.9999", DUOI = "C11.2 20.8297 13.5 21.4 16 21.35", PT = "M21.25 16C22.4748 12.4787 20.3955 9.076 17.9425 6.8575", PD = "M21.25 16C19.9341 19.7833 15.0556 18.4722 13.3333 17.3333";
const TRAIF = "m9.3327 21c-.1355 0-.2735-.0273-.4056-.086-3.1361-1.3939-5.8959-4.3945-7.03-7.6439-.8665-2.4824-.7337-4.9257.3828-7.0664C4.7207 1.5267 10.3672 1.8196 14.4641 3.4921c.5111.2089.7565.7923.5475 1.304-.2089.5111-.7923.7565-1.304.5475-1.2012-.4896-7.3105-2.7083-9.6543 1.7852-1.0801 2.0703-.7416 4.1244-.2676 5.4824.946 2.7103 3.3385 5.3125 5.9537 6.4747.5045.2247.7317.8157.5079 1.3203-.166.3724-.5312.5937-.9147.5937Z";
const PHAIF = "m17.4297 19.5137c-1.8672 0-3.7083-.7252-4.6477-1.3464-.4609-.3047-.5872-.9251-.2825-1.3855.3033-.4616.9232-.5885 1.3855-.2825 1.0305.6809 3.2767 1.3471 4.8171.8243.7845-.2649 1.3092-.8053 1.6035-1.6524 1.2721-3.6576-1.6979-6.8639-3.0332-8.0723-.4101-.3704-.4415-1.0027-.0709-1.4121.3697-.4121 1.0045-.4415 1.4121-.0709 3.3977 3.0736 4.7363 6.8913 3.5813 10.2129-.4968 1.4277-1.4831 2.4271-2.8523 2.89-.6165.2083-1.2663.2949-1.9128.2949Z";
const em = (k) => { const u = Math.min(1, Math.max(0, k)); return u * u * (3 - 2 * u); };
const NGOI = [9.6667, 14.3333], DO = 180 / Math.PI;
// Viền bút (đường giữa nét) để đo khoảng cách tới đầu mực.
const VIENB = mauDuong("M9.6667 14.3333L13.878 12.7016L18.6057 5.8795C19.311 4.8448 19.0444 3.4328 18.0097 2.7275C16.975 2.0222 15.563 2.2888 14.8577 3.3235L10.13 10.1456L9.6667 14.3333");
const doDai = (P) => P.reduce((m, p, i) => [...m, i ? m[i - 1] + Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) : 0], []);
/** Bút nện vào lòng vòng như cọc. but: dãy mốc x, y, r của ngòi; muc: phần mực tụt khỏi miệng [trái, phải]; duoi: phần mực chạy luồn dưới đáy; vong: cả vòng phồng, nẩy; khe: khoảng trống tối thiểu từ bút tới mực; chui: số ms cuối lượt để đầu mực chui về sau thân bút.
 * Hai đầu mực ở miệng vòng vừa theo mốc vừa luôn né thân bút, nên bút nghiêng tới đâu miệng mở tới đó. */
export const nenBut = (dur, { but, muc: [mt, mp], duoi, vong, root, khe = 0.8, chui = 210 }) => {
  const op = yenDong(dur), T = (k, s) => track(k, s, dur), bx = T("tx", but.x), by = T("ty", but.y), br = T("r", but.r), vs = T("s", vong.s), vx = T("tx", vong.tx ?? "1L 0"), vy = T("ty", vong.ty ?? "1L 0");
  const vien = (t) => { const g = tai(br, t) / DO, c = Math.cos(g), n = Math.sin(g), x0 = NGOI[0] + tai(bx, t), y0 = NGOI[1] + tai(by, t); return VIENB.map(([x, y]) => { const a = x - NGOI[0], b = y - NGOI[1]; return [x0 + a * c - b * n, y0 + a * n + b * c]; }); };
  const mieng = (d, moc) => {
    const P = mauDuong(d), D = doDai(P), L = D.at(-1), M = T("tx", moc), V0 = vien(0), g0 = cach(P.at(-1), V0) - 2, het = L + daiDu(P.at(-1));
    const dai = (t) => { const V = vien(t), s = tai(vs, t), can = 2 + Math.min(g0, khe) + (khe - Math.min(g0, khe)) * Math.min(1, t / 90, em((dur - 20 - t) / chui)) - 1e-3; let i = P.length - 1; while (i > 1 && cach([12 + (P[i][0] - 12) * s + tai(vx, t), 12 + (P[i][1] - 12) * s + tai(vy, t)], V) < can) i--; return Math.min(D[i], L - tai(M, t)); };
    // Từ lúc miệng mở hết cỡ (moc thứ ba), mực chỉ khép một chiều: mỗi lúc lấy độ dài ngắn nhất từ đó về sau.
    const mo = +/(\d+)\D/.exec(moc.split(",").at(-2).trim())[1], K = Array.from({ length: Math.ceil(dur / 4) + 1 }, (_, i) => dai(Math.min(dur, i * 4)));
    for (let i = K.length - 2; i * 4 >= mo; i--) K[i] = Math.min(K[i], K[i + 1]);
    const lay = (t) => { const i = Math.min(K.length - 2, Math.floor(t / 4)); return K[i] + (K[i + 1] - K[i]) * Math.min(1, t / 4 - i); };
    return { ...khung(dur, "12 12", "vong", (t) => ({ d: (1 - lay(t) / het) / 1.01 })), op: op.dong };
  };
  const L = dodai(TD), het = L + dodai(TD.slice(0, 1) + TD.slice(TD.lastIndexOf(" ", TD.lastIndexOf(" ") - 1) + 1) + DUOI) + daiDu([16, 21.35]), dk = T("tx", duoi);
  return {
    ...(root ? { root } : {}), vong: { o: "12 12", ...vong }, yen: { o: "12 12", op: op.yen },
    but: { o: NGOI.join(" "), tx: but.x, ty: but.y, r: but.r },
    tt: mieng(TT, mt), pt: mieng(PT, mp), pd: { o: "12 12", up: "vong", op: op.dong },
    td: { ...khung(dur, "12 12", "vong", (t) => ({ d: (1 - (L + tai(dk, t)) / het) / 1.01 })), op: op.dong },
  };
};
const vong = (c, yen = net("yen", TRAI, c) + net("yen", PHAI, c)) => yen + net("tt", chia(TT) + DU, c, AN) + net("td", chia(TD + DUOI) + DU, c, AN) + net("pt", chia(PT) + DU, c, AN) + net("pd", PD, c, AN);
const DUR = 920;
export default {
  y: "Bút ngả ra sau lấy đà rồi nện ngòi xuống lòng vòng như đóng cọc, miệng vòng bật toang, mực giật chạy tụt xuống luồn qua đáy, vòng phồng lên, rồi bút nhổ về, mực chạy ngược lên khép miệng lại",
  spec: spec(DUR, nenBut(DUR, {
    but: { x: "180S 1.7, 215L 1.7, 315F -.5, 450L -.5, 640G .3, 800G 0", y: "180S -1.5, 215L -1.5, 315F 2, 345O 1.75, 450L 1.75, 640G -.3, 800G 0", r: "180S 9, 215L 9, 315F -8, 450L -8, 640G 2, 800G 0" },
    muc: ["215L 0, 315L 1, 440O 6.1, 455L 6.1, 900S 0", "215L 0, 290G 4, 540L 4, 900S 0"], duoi: "190S -1.5, 315L -1.5, 440L 5.5, 475O 6, 495L 6, 710G -.6, 840G 0",
    vong: { s: "190S .96, 315L .96, 410O 1.04, 470L 1.04, 660G .985, 820G 1" },
  }), { tron: true }),
  ve: {
    outline: khoet(den("but", BUT), vong(1)) + net("but", BUT, 2),
    "outline-duo": khoet(den("but", BUT), vong(1)) + mang("but", BUT, 2, 'opacity=".3"') + net("but", BUT),
    fill: vong(1, mang("yen", TRAIF) + mang("yen", PHAIF)) + mang("but", BUTT, 2),
    "fill-duo": mo(0.4, vong(2, mang("yen", TRAIF, 2) + mang("yen", PHAIF, 2))) + mang("but", BUTT),
  },
};
