import { spec } from "./_dung.mjs";
import { ten } from "./arrows-opposite-direction-x.mjs";
import { vongHe } from "./circle-arrow-in.mjs";
import { diaHo } from "./circle-login.mjs";
// Mép thứ nhất (270 độ, đỉnh vòng) dính đuôi tên, mép thứ hai (245,6 độ) là đầu dây tự do.
const V = vongHe({ h: 257.79, he: [12.21, 12.21], huong: 90 });
const A = ten("a", [12, 16.3333], [12, 2.3333], [[7.6667, 12], [16.3333, 12]], { them: 3, xoe: true });
export const D = diaHo({ tam: [12, 12], r: 9.6667, V, A, ranh: "M12 0V3.4" });
/** Dọi dây: đuôi tên luôn móc ở đỉnh vòng, nên `duoi` tự tính từ dat và doc của vòng (viết hai dãy cùng mốc, cùng đường cong). */
export const doi = (dur, { ten: t, vong, ...k }) => {
  const d = vong.doc.split(","), duoi = vong.dat.split(",").map((m, i) => { const [a, v] = m.trim().split(/\s+/), [b, w] = d[i].trim().split(/\s+/); if (a !== b) throw Error("dat và doc phải cùng mốc"); return `${a} ${+(v - 9.6667 * w).toFixed(4)}`; }).join(", ");
  const s = D.di(dur, { ten: { ...t, duoi }, vong: { h: 90, ...vong, huong: 90 }, ...k });
  s.rk = { ...s.rk, ty: duoi };
  return spec(dur, s, { tron: true });
};
export default {
  y: "Như thả dây dọi: mũi tên được cuốn lên sát đỉnh, rồi rơi xuống, dây tuôn ra làm đầu kia của vòng chạy tụt lại, hết dây thì căng phựt ghì đỉnh vòng trũng xuống, rồi vòng nảy lên và dây cuốn về",
  spec: doi(920, {
    ten: {
      mui: "170S -5, 190L -5, 430S 3.05, 455L 3.05, 650S -.7, 820G 0",
      xoe: "170S 5, 190L 5, 350S -6, 450S 5, 650S 0, 820G 0",
    },
    vong: {
      he: "1L 0", he2: "170S -4, 200L -4, 420S 46, 450L 46, 770S -3, 870G 0",
      dat: "345L 0, 450S 1.25, 480L 1.25, 650S -.35, 820G 0",
      doc: "345L 0, 450S -.06, 480L -.06, 650S .015, 820G 0",
      ngang: "345L 0, 450S .04, 480L .04, 650S -.01, 820G 0",
    },
  }),
  ve: D.ve({
    cung: "M12 2.333c5.339 0 9.667 4.328 9.667 9.667S17.339 21.667 12 21.667 2.333 17.339 2.333 12A9.67 9.67 0 0 1 8 3.197",
    net: ["M7.6667 12 12 16.3333 16.3333 12", "M12 16.3333V2.3333"],
    to: ["M13 1.384V13.9187l2.6267-2.6267c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-4.3333 4.3333c-.1947.1947-.4507.2933-.7067.2933s-.512-.0973-.7067-.2933l-4.3333-4.3333c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l2.6267 2.6267V1.384C5.5867 1.8907 1.3333 6.456 1.3333 12c0 5.8813 4.7853 10.6667 10.6667 10.6667s10.6667-4.7853 10.6667-10.6667c0-5.544-4.2533-10.1093-9.6667-10.616Z"],
    ranhDuo: false, tenSau: true,
    dia: "M22.6667 12C22.6667 6.1187 17.8813 1.3333 12 1.3333 6.1187 1.3333 1.3333 6.1187 1.3333 12 1.3333 17.8813 6.1187 22.6667 12 22.6667 17.8813 22.6667 22.6667 17.8813 22.6667 12Z",
    tenDuo: "M8.3733 11.2933C7.9827 10.9026 7.3493 10.9026 6.9587 11.2933 6.764 11.488 6.6653 11.744 6.6653 12 6.6653 12.256 6.7627 12.512 6.9587 12.7067L11.292 17.04C11.6827 17.4307 12.316 17.4307 12.7067 17.04L17.04 12.7067C17.4307 12.316 17.4307 11.6827 17.04 11.292 16.6493 10.9013 16.016 10.9013 15.6253 11.292L12.9987 13.9187V2.3333C12.9987 1.7813 12.5507 1.3333 11.9987 1.3333 11.4467 1.3333 10.9987 1.7813 10.9987 2.3333V13.9187L8.372 11.292 8.3733 11.2933Z",
  }),
};
