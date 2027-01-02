import { dayDen, HAT, RA, VE } from "../ky/square-dotted.mjs";
// Hai tia lửa từ hạt giữa cạnh trên (hạt 2) chạy về hai phía, gặp nhau ở hạt giữa cạnh dưới (hạt 10) thì nổ. Vòng nổ tròn bán kính 13,5.
const T = (n) => Math.round(8 + 14 * (1 - (1 - n / 8) ** 1.3)), NO = 23;
export default {
  y: "Dây pháo: hạt giữa cạnh trên bén lửa, hai tia lửa chạy về hai phía nhanh dần, gặp nhau ở đáy thì nổ tung, cả dây bắn toả ra thành vòng tròn to khỏi khung, lơ lửng xoay nhẹ, rồi các hạt rụng dần về đúng hàng",
  spec: dayDen(1050, (i) => {
    const n = Math.min((i - 2 + 16) % 16, (2 - i + 16) % 16), t = T(n), d = 8 - n, b = NO + Math.round(d * 0.4), v = 43 + Math.round(n * 0.6), [x, y] = RA[i], [X, Y] = HAT[i], g = (Math.PI * 2 * (i - 2)) / 16, nx = 13.5 * Math.sin(g) - X, ny = -13.5 * Math.cos(g) - Y;
    const m = (f, e, s, r) => [f, e, s, r * x, r * y], q = (f, e, s, k) => [f, e, s, k * nx, k * ny], dau = n ? [m(t - 5, "L", 1, 0), m(t - 3, "S", 0.78, -0.5)] : [m(5, "S", 0.7, -0.9)];
    return [...dau, m(t, "S", 1.7, 1.3), ...(t + 6 < b - 1 ? [m(t + 6, "S", 1, 0), m(b - 1, "S", 0.9, -0.6)] : [m(b - 1, "S", 1.3, -0.4)]), q(b + 9, "O", 1.7, 1), q(v - 8, "S", 1.5, 0.94), m(v + 2, "F", 1.15, -0.8), m(v + 10, "S", 1, 0)];
  }, "20L 1, 24S .95, 33S 1.2, 39L 1.18, 49S .95, 57S 1", { r: "24L 0, 38S 16, 50S 0" }),
  ve: VE,
};
