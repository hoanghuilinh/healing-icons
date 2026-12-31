import { spec, net, mang, mo, track, AN } from "./_dung.mjs";
import { tai, khung } from "./file.mjs";
import { tam, veTam, hien, nghi } from "./folder-4.mjs";
const LUNG = "M5.5733 20.3333H5C3.5267 20.3333 2.3333 19.14 2.3333 17.6667V5C2.3333 4.264 2.9307 3.6667 3.6667 3.6667H8.7293C9.1133 3.6667 9.48 3.8333 9.7333 4.1227L12.8333 7.6667H20.3347";
const LUNGT = "M5.5733 21.3333h-.5733c-2.0227 0-3.6667-1.644-3.6667-3.6667V5c0-1.2867 1.0467-2.3333 2.3333-2.3333h5.0627c.6733 0 1.3147.2907 1.7573.7987l2.8 3.2013h7.048c.552 0 1 .448 1 1s-.448 1-1 1h-7.5013c-.288 0-.5627-.124-.752-.3413l-3.1-3.544c-.064-.0733-.1547-.1133-.2507-.1133H3.6667c-.184 0-.3333.1493-.3333.3333V17.6667c0 .9187.748 1.6667 1.6667 1.6667h.5733c.552 0 1 .448 1 1s-.448 1-1 1Z";
// Cạnh phải của lưng kéo thẳng xuống dưới mặt trước (khuất lúc nghỉ), để lúc mặt trước ngả ra không thấy mép xéo.
const LUNGD = "M18.6 21.3333H5C2.9744 21.3333 1.3333 19.6923 1.3333 17.6667V5C1.3333 3.7117 2.3784 2.6667 3.6667 2.6667H8.7293C9.4025 2.6667 10.043 2.9584 10.4857 3.4639L13.2872 6.6667H19.0013C20.29 6.6667 21.3347 7.7113 21.3347 9V18.6Z";
const TRUOC = "M21.5827 11H7.0773C6.448 11 5.9053 11.4387 5.7733 12.0533L4.3453 18.72C4.168 19.5507 4.8 20.3333 5.6493 20.3333H20.1533C20.7827 20.3333 21.3253 19.8947 21.4573 19.28L22.8853 12.6133C23.0627 11.7827 22.432 11 21.5827 11Z";
const TRUOCT = "M23.3973 10.8667c-.4453-.552-1.1067-.8667-1.8147-.8667H7.0787c-1.0933 0-2.0533.776-2.2813 1.844l-1.428 6.6667c-.148.6933.0227 1.4053.468 1.956.444.5507 1.1067.8653 1.8133.8653H20.1533c1.0933 0 2.0533-.776 2.2813-1.844l1.428-6.6667c.148-.6933-.0213-1.4053-.4667-1.956Z";
const TRUOCD = "M4.4796 11.8434C4.7106 10.7677 5.6608 10 6.7613 10H21.5827C23.0712 10 24.1729 11.3719 23.8633 12.8221L22.4352 19.4895C22.2041 20.5651 21.254 21.3333 20.1533 21.3333H5.3333C3.8463 21.3333 2.7415 19.9629 3.0514 18.5112L4.4796 11.8434Z";
const R5 = 1.3333, PHAI = "M20.3347 7.6667V20";
/** cao: mép trên mặt trước (nghỉ 11); day: mép trên đẩy sang phải bao nhiêu (số âm là lùi về trái); lung: các mốc của lưng. */
export const vay5 = (dur, { cao, day, lung }) => {
  const C = track("tx", `0L 11, ${cao}`, dur), X = track("tx", day, dur), op = hien(dur);
  const mat = (ten, l) => tam(dur, ten, (t) => { const y = tai(C, t), x = tai(X, t); return [[6 - l + x, y], [23.2313 + x, y], [21.2315, 20.3333], [4 - l, 20.3333]]; }, R5, { op });
  return {
    yen: { o: "12 20.3333", op: nghi(dur) }, lung: { o: "2.3333 20.3333", ...lung },
    // Cạnh phải của lưng lộ dần khi mặt trước ngả ra, luôn cách mép mặt trước đúng khe lúc nghỉ.
    lp: { ...khung(dur, "2.3333 20.3333", "lung", (t) => ({ d: (1 - Math.max(0.01, tai(C, t) - 11) / 12.3333) / 1.01 })), op },
    ...mat("m", 0), ...mat("n", 0.32), // n: Fill Duo, hình gốc rộng hơn 0,32 về bên trái
  };
};
const DUR = 920;
export default {
  y: "Mặt trước vẫy như cánh: hé một nhịp nhỏ, rồi quạt mạnh xuống mở toang làm cả bìa nhấc mình lên, khép về dáng hé và đặt xuống",
  spec: spec(DUR, {
    root: { o: "12 21.3333", ty: "120O .6, 230G .4, 300G .9, 470O -1.2, 540L -1.2, 680F .3, 800G 0", sy: "120O .97, 300G .95, 460O 1, 640L 1, 710O .96, 830G 1" },
    ...vay5(DUR, { cao: "175G 13.4, 290G 10.6, 455F 17, 520L 17, 700G 10.4, 830G 11", day: "175G .1, 290G -.5, 455F .1, 520L .1, 700G -.4, 830G 0", lung: {} }),
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG, 2) + net("lp", PHAI, 2, AN) + net("yen", TRUOC) + veTam("m", R5, 1, { ruot: false }),
    "outline-duo": mo(0.3, mang("yen", TRUOC, 2), veTam("m", R5, 2, { vien: false })) + net("lung", LUNG) + net("lp", PHAI, 1, AN) + net("yen", TRUOC) + veTam("m", R5, 1, { ruot: false }),
    fill: mang("lung", LUNGT, 2) + net("lp", PHAI, 2, AN) + mang("yen", TRUOCT) + veTam("m", R5),
    "fill-duo": mo(0.4, mang("lung", LUNGD, 2)) + mang("yen", TRUOCD) + veTam("n", R5),
  },
};
