import { spec, net, mang, mo } from "./_dung.mjs";
const tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const V1 = "M1.1933 22.6667C1.7667 20.7387 3.5533 19.3333 5.6667 19.3333 7.78 19.3333 9.5667 20.7387 10.14 22.6667", V2 = "M14.9253 9.6973C14.1253 9.052 13.108 8.6667 12 8.6667 10.892 8.6667 9.8747 9.052 9.0747 9.6973", V3 = "M13.86 22.6667C14.4333 20.7387 16.22 19.3333 18.3333 19.3333 20.4467 19.3333 22.2333 20.7387 22.8067 22.6667";
const T1 = "M5.6667 18.3333C3.1774 18.3333.944 19.9987.2347 22.3813.144 22.684.2027 23.012.392 23.264.5814 23.5173.8774 23.6667 1.1934 23.6667H10.14C10.456 23.6667 10.752 23.5173 10.9414 23.264 11.1307 23.012 11.1894 22.684 11.0987 22.3813 10.3894 19.9973 8.156 18.3333 5.6667 18.3333Z", T3 = "M18.3333 18.3333C15.844 18.3333 13.6107 19.9987 12.9014 22.3813 12.8107 22.684 12.8694 23.012 13.0587 23.264 13.248 23.5173 13.544 23.6667 13.86 23.6667H22.8067C23.1227 23.6667 23.4187 23.5173 23.608 23.264 23.7973 23.012 23.856 22.684 23.7653 22.3813 23.056 19.9973 20.8227 18.3333 18.3333 18.3333Z";
const T2 = "M10.2263 13.0026H13.7736C14.0887 11.5564 15.0744 10.3606 16.3884 9.7573 15.3313 8.4704 13.7273 7.6693 12 7.6693 10.2729 7.6693 8.6691 8.4709 7.6119 9.7575 8.9258 10.3608 9.9113 11.5565 10.2263 13.0026Z";
const m = (k) => k.map(([t, e, v]) => `${t}${e} ${+v.toFixed(3)}`).join();
/** Một người trong làn sóng: ngồi thụp, bật dậy, ngồi xuống. a: lúc bắt đầu; ngoi, len: quãng thụp và quãng bật; ne: ngả ra ngoài cho khỏi chạm người giữa; som: phần ngả có sẵn từ lúc thụp; dau: đầu nhô thêm so với vai lúc bật. Vai co bao nhiêu thì đầu hạ theo bấy nhiêu nên khe cổ không hẹp lại. */
export const nhom = (a, x, y, yd, { ngoi = 0.8, len, ne = 0, som = 0, gian = 1.12, co = 0.86, dau = 0.6 }) => {
  const L = (a ? [[a, "L", 0]] : []), M = (a ? [[a, "L", 1]] : []), k = (...v) => [115, 310, 345, 480, 560, 690].map((t, i) => [a + t, "OOLFOG"[i], v[i]]);
  return [
    { o: `${x} ${y}`, ty: m([...L, ...k(-0.12, -len, -len * 0.98, 0, 0, 0)]), tx: m([...L, ...k(0, ne * 0.35, ne * 0.35, 0, 0, 0)]), sy: m([...M, ...k(0.82, gian, gian, 1, 0.9, 1)]), sx: m([...M, ...k(1, co, co, 0.98, 1, 1)]) },
    { o: `${x} ${yd}`, ty: m([...L, ...k(ngoi, -len - dau, -len * 0.98 - dau, 0, 0.5, 0)]), tx: m([...L, ...k(ne * som, ne, ne, ne * 0.1, 0, 0)]) },
  ];
};
/** Cả ba người, ngoai: số riêng của hai người trước, giua: của người giữa. */
export const lanSong = (ngoai, giua) => {
  const [vai1, dau1] = nhom(0, 5.6667, 23.6667, 14, { ...ngoai, ne: -ngoai.ne }), [vai2, dau2] = nhom(140, 12, 13, 3.3333, giua), [vai3, dau3] = nhom(280, 18.3333, 23.6667, 14, ngoai);
  return { vai1, dau1, vai2, dau2, vai3, dau3 };
};
export default {
  y: "Làn sóng khán đài chạy từ trái sang phải: người trái ngồi thụp rồi bật nhổm dậy, tới người giữa, tới người phải, ai bật xong thì ngồi phịch xuống",
  // Người giữa ở sát mép trên: cả nhóm thu nhẹ quanh mặt đất để người giữa có chỗ nhổm lên.
  spec: spec(1000, { root: { o: "12 23.6667", s: "240O .9, 640L .9, 960S 1" }, ...lanSong({ len: 3.2, ne: 2, som: 0.5 }, { len: 1.5, gian: 1.08, co: 0.94, dau: 0.6 }) }),
  ve: {
    outline: net("vai1", V1) + net("dau1", tron(5.6667, 14, 2.3333)) + net("vai2", V2, 2) + net("dau2", tron(12, 3.3333, 2.3333), 2) + net("vai3", V3) + net("dau3", tron(18.3333, 14, 2)),
    "outline-duo": mo(0.3, mang("dau1", tron(5.6667, 14, 2.3333), 2), mang("dau2", tron(12, 3.3333, 2.3333), 2), mang("dau3", tron(18.3333, 14, 2), 2)) + net("vai1", V1) + net("dau1", tron(5.6667, 14, 2.3333)) + net("vai2", V2) + net("dau2", tron(12, 3.3333, 2.3333)) + net("vai3", V3) + net("dau3", tron(18.3333, 14, 2)),
    fill: mang("vai1", T1) + mang("vai3", T3) + mang("dau1", tron(5.6667, 14.0007, 2.6667)) + mang("dau3", tron(18.3333, 14.0007, 2.6667)) + mang("dau2", tron(12, 3.334, 2.6667), 2) + mang("vai2", T2, 2),
    "fill-duo": mang("vai1", T1) + mang("vai3", T3) + mang("dau1", tron(5.6667, 14.0007, 2.6667)) + mang("dau3", tron(18.3333, 14.0007, 2.6667)) + mo(0.4, mang("vai2", T2, 2), mang("dau2", tron(12, 3.334, 2.6667), 2)),
  },
};
