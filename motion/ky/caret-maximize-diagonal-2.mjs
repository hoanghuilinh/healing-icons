import { tre } from "./arrows-reduce-x.mjs";
import { dao, hinhGoc, veGocs } from "./caret-maximize.mjs";
// Quẹt đá lửa: hai tam giác kề cạnh huyền, trượt ngược chiều nhau dọc khe (ngang), hết cú quẹt thì toé ra hai góc.
export const T = { a: hinhGoc([5.3333, 5.3333], [1, 1], 6.1947), c: hinhGoc([18.6667, 18.6667], [-1, -1], 6.1947) };
const P = {
  DP: { net: "M19 12.472v6.1947c0 .184-.1493.3333-.3333.3333h-6.1947c-.2973 0-.4453-.3587-.236-.5693l6.1947-6.1947c.2093-.2093.5693-.0613.5693.236Z", to: "M19.176 11.2387c-.5027-.208-1.072-.0907-1.452.2893l-6.196 6.196c-.3813.3827-.4947.9533-.288 1.452.208.5.692.8227 1.232.8227h6.1947c.736 0 1.3333-.5987 1.3333-1.3333v-6.1947c0-.5413-.3227-1.0253-.824-1.232Z" },
  TT: { net: "M5 11.528V5.3333c0-.184.1493-.3333.3333-.3333h6.1947c.2973 0 .4453.3587.236.5693l-6.1947 6.1947c-.2093.2093-.5693.0613-.5693-.236Z", to: "M12.76 4.8227c-.208-.5-.692-.8227-1.232-.8227H5.3333c-.736 0-1.3333.5987-1.3333 1.3333v6.1947c0 .5413.3227 1.0253.824 1.232.1653.068.34.1013.5107.1013.348 0 .6867-.136.9413-.3907l6.196-6.196c.3813-.3827.4947-.9533.288-1.452Z" },
};
/** k: { tien, ngang, r } chung cho hai viên, viên dưới trễ `lech` ms. */
export const quet = (D, k, lech) => dao(D, [["c", T.c, Object.fromEntries(Object.entries(k).map(([n, m]) => [n, tre(m, lech)]))], ["a", T.a, k]]);
export default {
  y: "Như hai viên đá lửa: hai tam giác áp cạnh huyền, kéo lệch nhau dọc khe lấy đà rồi quẹt mạnh một đường ngược chiều, toé bắn ra hai góc",
  spec: quet(920, { tien: "180S -3.05, 335L -3.05, 470S 3.3, 500L 3.3, 740S -.4, 870G 0", ngang: "180S -2.3, 215L -2.3, 355S 2.5, 500S .5, 740G 0", r: "215L 0, 335L 0, 460S 9, 740S -2, 880G 0" }, 12),
  ve: veGocs([["c", T.c, P.DP, 2], ["a", T.a, P.TT, 1]]),
};
