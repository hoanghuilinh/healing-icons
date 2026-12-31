import { spec, net, mang, den, khoet } from "./_dung.mjs";
import { mauDuong } from "./chats.mjs";
import { phongBiNe, theoXien, vePhongBi } from "./envelope-arrow-right.mjs";
import { khung } from "./file.mjs";
const NGHE = "M15.2219 18.54L17.3601 16.6973C17.5968 16.508 17.676 16.1827 17.5531 15.9053L17.0747 14.7293C16.9423 14.4307 16.6137 14.272 16.298 14.3547L14.8169 14.8413C14.5315 14.9347 14.3307 15.2107 14.3496 15.5107C14.6024 19.5227 17.8115 22.7307 21.8228 22.984C22.1227 23.0027 22.3985 22.8013 22.4924 22.516L22.9789 21.036C23.0608 20.72 22.9023 20.3907 22.6041 20.2587L21.4276 19.78C21.1507 19.6573 20.8257 19.736 20.6364 19.9733L18.7935 22.112";
const DAC = "M22.9811 19.3327L21.8333 18.8665C21.1413 18.5592 20.3281 18.7579 19.8783 19.3203L18.5352 20.8795C17.7032 20.3411 16.9923 19.6301 16.4539 18.7981L17.9857 17.4772C18.5756 17.0045 18.7735 16.1913 18.4792 15.5287L17.9883 14.3229C17.6556 13.5756 16.8411 13.1804 15.9856 13.4049L14.5051 13.8912C13.7785 14.1295 13.3039 14.8216 13.3515 15.5741C13.6353 20.0832 17.2499 23.6979 21.7597 23.9817C21.7943 23.9837 21.8281 23.9849 21.8625 23.9849C22.5741 23.9849 23.2148 23.5213 23.442 22.828L23.9465 21.2869C24.1523 20.494 23.7584 19.6777 22.9811 19.3327Z";
const MAU = mauDuong(NGHE, 0.3), Y = 15.7448, X = 11.0188;
/** Ống nghe xoay dựng lên thì khoảng hở quanh nó tiến sát cạnh phải của thư (Fill Duo), để lại dải mảnh nhọn: đo bề ngang dải đó trong hệ toạ độ của thư, hẹp dần thì mảng che dứt ngang cả dải ở phía trên, có góc bo. */
const cheDai = (dur, than, nghe) => {
  const M = theoXien(dur, than), N = theoXien(dur, nghe);
  const hep = (t) => {
    const m = M(t), [ox, oy] = m([0, 0]), [ax, ay] = m([1, 0]), [bx, by] = m([0, 1]), a = ax - ox, b = ay - oy, c = bx - ox, d = by - oy, D = a * d - b * c;
    // Quanh nét giữa của ống nghe, khoảng hở rộng 3; chỉ xét thuỳ trên (cao hơn mép dứt lúc nghỉ).
    const P = MAU.map(N(t)).map(([x, y]) => [((x - ox) * d - (y - oy) * c) / D, ((y - oy) * a - (x - ox) * b) / D]), tren = P.filter((p) => p[1] < 17), phai = Math.max(...tren.map((p) => p[0]));
    return { rong: 19.6667 - phai, dinh: Math.min(...P.map((p) => p[1])) - 3 };
  };
  const r0 = hep(0).rong;
  return khung(dur, "22 12", "than", (t) => { const { rong, dinh } = hep(t), u = Math.min(1, Math.max(0, (r0 - 0.1 - rong) / 0.7)); return { tx: -u, ty: u * Math.min(0, dinh + 0.6 - 16.15) }; });
};
/** Ống nghe reo cạnh thư: nghe là chuyển động của ống nghe; than, nap, hep, khe như phongBiNe. */
export const reoThu = (dur, { nghe, than, nap, hep = [4, 8], khe = 1.2 }) => { const M = theoXien(dur, nghe); return { ...phongBiNe(dur, { than, nap, vat: (t) => MAU.map(M(t)), y: Y, x: X, hep, khe, v: 2.4, dy: -0.6667 }), che: cheDai(dur, than, nghe), nghe }; };
const DUR = 900;
export default {
  y: "Ống nghe nín lại một nhịp rồi reo một hồi mạnh dần lên, lắc gấp quanh giữa cán, lá thư bên cạnh bị rung lây bần bật ngược chiều, nắp thư nảy lách cách theo từng tiếng chuông, rồi cả hai rung nhỏ dần và nằm yên",
  spec: spec(DUR, reoThu(DUR, {
    nghe: { o: "18.4 19", r: "100S 4, 170S -9, 235S 9, 305S -14, 375S 14, 450S -18, 525S 11, 595S -8, 665S 4, 745S -1.5, 830S 0", tx: "14L -.12, 110S -.9, 560L -.9, 760G -.14, 886L -.12, 899L 0", ty: "14L -.12, 110S -.9, 560L -.9, 760G -.14, 886L -.12, 899L 0" },
    than: { o: "12 11.3333", r: "120S 0, 200S 2.2, 265S -2.8, 335S 3.9, 405S -4.8, 480S 5.2, 555S -3.8, 625S 2.1, 695S -1, 790S 0", tx: "110S -.45, 200S -.7, 265S -.3, 335S -.75, 405S -.3, 480S -.8, 555S -.3, 625S -.4, 760S 0", ty: "110S -1.2, 545L -1.2, 760G 0" },
    nap: "135L 0, 205S -1, 265S -.2, 340S -1.5, 405S -.4, 485S -1.9, 560S -.4, 635S -.9, 710S .1, 790S 0",
  }), { tron: true }),
  ve: {
    ...vePhongBi({ y: Y, x: X, dy: -0.6667, ho: "", dau: (c) => mang("nghe", NGHE, c) + net("nghe", NGHE, c), dauT: (c) => mang("nghe", DAC, c) }),
    // Fill Duo của icon này vẽ riêng: cạnh phải đi thẳng tới y 17,04 và mép nắp hơi khác các envelope-* khác.
    "fill-duo": khoet(den("nghe", DAC, 'stroke="#000" stroke-width="4" stroke-linejoin="round"') + den("che", "M30 16.15H23.7A1 1 0 0 1 22.7 17.15L20.8 16.9L19.3 16.74V40H30Z"), mang("than", "M5 2.6667H19A3.6667 3.6667 0 0 1 22.6667 6.3333V17A3 3 0 0 1 19.6667 20H5A3.6667 3.6667 0 0 1 1.3333 16.3333V6.3333A3.6667 3.6667 0 0 1 5 2.6667Z", 2, 'opacity=".4"'))
      + mang("than", "M1.3747 5.8033C1.6411 4.0401 3.1623 2.6895 5 2.6895H19C20.8373 2.6895 22.3583 4.0396 22.6251 5.8022L22.3573 5.95H1.6427Z") + mang("napd", "M1.3747 5.8033L10.873 11.0431C11.575 11.4302 12.4251 11.4301 13.1271 11.043L22.6251 5.8022L21.2 4.5H2.8Z") + mang("nghe", DAC),
  },
};
