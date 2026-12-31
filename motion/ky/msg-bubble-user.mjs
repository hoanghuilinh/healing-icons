import { spec, net, mang, khoet, den, AN, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
const BONG = "M17.6667 1.6667C14.7213 1.6667 12.3333 4.0547 12.3333 7 12.3333 7.9707 12.596 8.8773 13.0493 9.6613 13.3653 10.2547 13.0107 11.656 12.3333 12.3333 13.2533 12.3827 14.464 11.968 15.0053 11.6173 15.3653 11.8253 15.936 12.1 16.6827 12.2413 17.0013 12.3013 17.3307 12.3333 17.6667 12.3333 20.612 12.3333 23 9.9453 23 7 23 4.0547 20.612 1.6667 17.6667 1.6667Z";
const KHOI = "M17.6667.6667c-3.492 0-6.3333 2.8413-6.3333 6.3333 0 1.1067.2947 2.2.82 3.1013.076.2453-.1267 1.124-.528 1.5253-.2787.2787-.368.696-.2267 1.064.14.3693.4853.62.88.6413.0653.0027.1333.0053.2.0053.8373 0 1.8133-.2627 2.5307-.5907.4733.2213.972.3813 1.4853.4787.3853.072.7787.1093 1.1693.1093 3.492 0 6.3333-2.8413 6.3333-6.3333S21.1587.6667 17.6667.6667Z";
const KHOID = "M11.3334 7C11.3334 3.5024 14.1691.6667 17.6667.6667 21.1643.6667 24 3.5024 24 7 24 10.4976 21.1643 13.3333 17.6667 13.3333 17.2672 13.3333 16.8759 13.2953 16.4976 13.2241 15.9047 13.1118 15.4045 12.9288 15.0113 12.7463 14.7279 12.876 14.4109 12.9923 14.0909 13.0855 13.5444 13.2446 12.8923 13.3648 12.2798 13.3319 11.8857 13.3108 11.5408 13.0597 11.3996 12.6911 11.2583 12.3225 11.3471 11.9053 11.6263 11.6262 11.8046 11.4479 11.9934 11.1049 12.0967 10.7116 12.146 10.5242 12.1664 10.3596 12.1661 10.2366 12.1659 10.1684 12.1595 10.1298 12.1564 10.1143 11.6357 9.1957 11.3334 8.1344 11.3334 7Z";
const tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const VAI = "M1 21.3333C1.7 19.204 3.704 17.6667 6.068 17.6667 8.432 17.6667 10.436 19.204 11.136 21.3333";
const VAIT = "M1 22.3333h10.136c.32 0 .6227-.1533.8093-.4133s.2413-.5933.14-.8987c-.856-2.6053-3.2733-4.3547-6.0187-4.3547S.9067 18.416.0493 21.0213c-.1.3053-.048.6387.14.8987.188.26.4893.4133.8093.4133Z", VAID = "M.05 21.0281C.8809 18.5007 3.2593 16.6737 6.068 16.6737 8.8767 16.6737 11.2551 18.5007 12.086 21.0281 12.1861 21.3328 12.1341 21.6671 11.946 21.9268 11.758 22.1865 11.4567 22.3404 11.136 22.3404H1C.6793 22.3404.378 22.1865.19 21.9268.0019 21.6671-.0501 21.3328.05 21.0281Z";
export const DUR = 900;
// Bản trong khung giữ bong bóng hụt một chút tới ms cuối (hình gốc chạm mép 24), nên lấy mẫu thêm ở đó.
const GIU = [896, 899], O = [12.3333, 12.3333], C = [17.6667, 7], DO = Math.PI / 180;
/** Bong bóng thổi phồng từ chóp đuôi: s cỡ, r nghiêng, tx, ty. Lòng bong bóng co theo tâm tròn và nhỏ đi nhanh hơn vỏ, nên viền luôn dày 2 dù bong bóng bé hay to. */
export const thoi = ({ s, r, tx = "0L 0", ty = "0L 0", ...nguoi }) => {
  const T = { s: track("s", s, DUR), r: track("r", r, DUR), tx: track("tx", tx, DUR), ty: track("ty", ty, DUR) }, v = (k, t) => tai(T[k], t);
  const vo = khung(DUR, O.join(" "), undefined, (t) => ({ tx: v("tx", t), ty: v("ty", t), r: v("r", t), s: v("s", t) }), GIU);
  const long = khung(DUR, C.join(" "), undefined, (t) => {
    const S = v("s", t), a = v("r", t) * DO, x = (C[0] - O[0]) * S, y = (C[1] - O[1]) * S;
    return { tx: v("tx", t) + O[0] + x * Math.cos(a) - y * Math.sin(a) - C[0], ty: v("ty", t) + O[1] + x * Math.sin(a) + y * Math.cos(a) - C[1], r: v("r", t), s: (6.3333 * S - 2) / 4.3333 };
  }, GIU);
  const DONG = `0L 0, 1L 1, ${DUR - 3}L 1, ${DUR - 2}L 0`, NGHI = `0L 1, 1L 0, ${DUR - 3}L 0, ${DUR - 2}L 1`;
  return spec(DUR, { bong: vo, vo: { ...vo, op: DONG }, yen: { ...vo, op: NGHI }, long, ...nguoi }, { tron: true });
};
// Lòng: hình bong bóng trừ nửa trong của nét (nét trắng vẽ đè trong mặt nạ).
const LONG = den("long", BONG, 'stroke="#fff" stroke-width="2" stroke-linejoin="round"');
const vo = (c) => net("yen", BONG, c) + khoet(LONG, mang("vo", KHOI, c, AN), "v");
export default {
  y: "Người ngả ra sau hít một hơi làm bong bóng xẹp về chóp đuôi, rồi chúi tới nói, bong bóng phồng vụt ra từ đuôi to quá cỡ một chút, rung một cái rồi yên",
  spec: thoi({
    // Người thu nhẹ và bong bóng lùi vào trong lúc lấy đà, nhờ vậy bong bóng phồng được quá cỡ gốc mà vẫn trong khung. Vai chủ yếu xoay, ít xô, để nét đều.
    s: "190G .66, 220L .66, 440O 1.05, 500L 1.05, 630G .95, 760G .988, 896L .988, 899L 1", r: "190G -14, 220L -14, 440O 0", tx: "190G -.5, 220L -.5, 440O -.72, 500L -.72, 640G 0", ty: "190G 0, 220L 0, 440O .15, 500L .15, 640G 0",
    vai: { o: "6.068 22.3333", tx: "2L .15, 180O .1, 215L .1, 390G .15, 500L .15, 680G .1, 898L .1, 899L 0", r: "180O -7, 215L -7, 390G 7, 500L 7, 680G -1.5, 810G 0", k: "180O 3, 215L 3, 390G -3, 500L -3, 680G 0", s: "180O .95, 500L .95, 690G 1" },
    // Thân tô đặc (Fill, Fill Duo) không có nét để dày mỏng: xô quanh đáy, cạnh dưới luôn phẳng; cùng mốc với vai nét.
    vaiDac: { o: "6.068 22.3333", tx: "2L .15, 180O .2, 215L .2, 390G .15, 500L .15, 680G .1, 898L .1, 899L 0", k: "180O 14, 215L 14, 390G -13, 500L -13, 680G 3, 810G 0", sx: "180O .95, 500L .95, 690G 1", sy: "180O 1.03, 215L 1.03, 390G .92, 500L .92, 680G 1.01, 810G 1" },
    dau: { o: "6.068 11.6667", tx: "180O -2, 220L -2, 400G .1, 500L .1, 690G -.2, 810G 0", ty: "180O .3, 220L .3, 400G .75, 500L .75, 690G -.05, 810G 0", s: "180O .95, 500L .95, 690G 1" },
  }),
  ve: {
    outline: vo(2) + net("vai", VAI) + net("dau", tron(6.068, 11.6667, 2.6667)),
    "outline-duo": mang("bong", BONG, 2, 'opacity=".3"') + vo(1) + net("vai", VAI) + net("dau", tron(6.068, 11.6667, 2.6667)),
    fill: mang("bong", KHOI, 2) + mang("vaiDac", VAIT) + mang("dau", tron(6.068, 11.6667, 3.6667)),
    "fill-duo": mang("bong", KHOID, 2, 'opacity=".4"') + mang("vaiDac", VAID) + mang("dau", tron(6.068, 12.3404, 3)),
  },
};
