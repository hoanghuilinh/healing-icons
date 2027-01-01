import { spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
import { doc } from "../ky-td/_td.mjs";
export const HINH = { d: [12, 7], h: 270, L: 11.785, n: 5 };
/** Con mèo: hai chân là hai ngọn cánh. Độ cao của đỉnh tính từ dáng cánh (m, c) nên chân đứng yên trên nền, chỉ rời nền đúng quãng `nhac`. */
export const meo = (dur, { m, c, nhac, x }) => {
  const M = doc("m", m, dur), U = doc("c", c, dur), N = doc("n", nhac, dur), { L, n } = HINH;
  const cao = (t) => Array.from({ length: n }, (_, j) => (L / n) * Math.cos(((45 + M(t) + (U(t) * j) / (n - 1)) * Math.PI) / 180)).reduce((a, b) => a + b);
  return spec(dur, nhipGoc("g", HINH, { m, c, tien: (t) => cao(t) - cao(0) + N(t), ...(x ? { x } : {}) }, dur), { tron: true });
};
export default {
  y: "Như mèo vươn lưng: khom rạp xuống, hai chân trượt ra, rồi cong lưng nhổm vụt lên, hai chân chụm lại kiễng khỏi nền, xong hạ người đứng về chỗ",
  spec: meo(860, {
    m: "190S 19, 225L 19, 420S -2, 480L -2, 680S -3, 830G 0",
    c: "190S 5, 225L 5, 430S -24, 490L -24, 690S 7, 840G 0",
    nhac: "250L 0, 440S 2.1, 490L 2.1, 650S 0",
  }),
  ve: veGoc([{ ten: "g", hinh: HINH, to: "M12.7067 6.2933c-.3907-.3907-1.024-.3907-1.4147 0L2.96 14.6267c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0l7.6267-7.6267 7.6267 7.6267c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-8.3333-8.3333Z", duo: "M12.7067 6.2933C12.316 5.9027 11.6827 5.9027 11.292 6.2933L2.96 14.6267C2.5693 15.0173 2.5693 15.6507 2.96 16.0413 3.3507 16.432 3.984 16.432 4.3747 16.0413L12.0013 8.4147 19.628 16.0413C19.8227 16.236 20.0787 16.3347 20.3347 16.3347 20.5907 16.3347 20.8467 16.2373 21.0413 16.0413 21.432 15.6507 21.432 15.0173 21.0413 14.6267L12.708 6.2933H12.7067Z" }]),
};
