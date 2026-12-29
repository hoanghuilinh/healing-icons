import { spec, net, mang, khoet } from "./_dung.mjs";
const DAU = "M9 7.25C10.5188 7.25 11.75 6.01878 11.75 4.5C11.75 2.98122 10.5188 1.75 9 1.75C7.48122 1.75 6.25 2.98122 6.25 4.5C6.25 6.01878 7.48122 7.25 9 7.25Z", VAI = "M8.903 9.758a6.24 6.24 0 0 0-5.612 3.712c-.365.825.087 1.774.947 2.045a15.9 15.9 0 0 0 4.667.73", KINH = "M13 15.25a2.25 2.25 0 1 0 0-4.499 2.25 2.25 0 0 0 0 4.5", CAN = "m14.59 14.59 1.66 1.66";
const DAUT = "M9 7.50049C10.7952 7.50049 12.25 6.04543 12.25 4.25049C12.25 2.45554 10.7952 1.00049 9 1.00049C7.20482 1.00049 5.75 2.45554 5.75 4.25049C5.75 6.04543 7.20482 7.50049 9 7.50049Z", VAIT = "M2.60518 13.1674C3.69058 10.7157 6.14168 9 8.99999 9C11.7634 9 14.1462 10.6037 15.2822 12.9257C15.3564 13.0774 15.4289 13.2326 15.4797 13.3894C15.8649 14.5805 15.1811 15.8552 13.9874 16.2313C12.705 16.6354 11.0072 17 8.99999 17C6.99283 17 5.29503 16.6354 4.01259 16.2313C2.74425 15.8317 2.05162 14.4186 2.60518 13.1674Z", KINHT = "M13 10C11.3428 10 10 11.3428 10 13C10 14.6572 11.3428 16 13 16C13.5565 16 14.0775 15.8486 14.5241 15.5847L15.7197 16.7803C16.0126 17.0732 16.4875 17.0732 16.7804 16.7803C17.0732 16.4874 17.0732 16.0126 16.7804 15.7197L15.5848 14.5241C15.8486 14.0774 16 13.5564 16 13C16 11.3428 14.6572 10 13 10ZM11.5 13C11.5 12.1712 12.1712 11.5 13 11.5C13.8288 11.5 14.5 12.1712 14.5 13C14.5 13.8288 13.8288 14.5 13 14.5C12.1712 14.5 11.5 13.8288 11.5 13Z";
const PHU = (c) => net("kinh", KINH, c) + net("kinh", CAN, c), PHUT = (c) => mang("kinh", KINHT, c, 'fill-rule="evenodd"');
// Bản tô: vai vẽ đủ, khoảng hở quanh kính đi theo kính, nên kính lia tới đâu thân lộ ra tới đó.
const KHE = `<path data-part="kinh" fill="#000" d="M13 8.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9"/><path data-part="kinh" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round" d="${CAN}"/>`;
const DUO = mang("dau", DAU, 2, 'opacity=".3"');
// Kính vòng lên ngang mặt bên phải rồi trở xuống sát vai: một vòng bầu dục cao, bắt đầu và kết thúc ở chỗ nghỉ (đáy vòng). Đi lên thì cán buông xuống nên kính không chạm mép phải.
const [T0, T1, N, RP, RT, RY] = [130, 590, 24, 1.4, 0.7, 2.4], n2 = (v) => +v.toFixed(2);
const vong = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.45 * u + 0.55 * u * u * (3 - 2 * u), g = Math.PI * (0.5 - 2 * e), c = Math.cos(g); return { t: Math.round(T0 + (T1 - T0) * u), x: (c > 0 ? RP : RT) * c + 0.3 * (1 - Math.sin(g)), y: RY * (Math.sin(g) - 1) }; });
const moc = (f) => vong.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v))}`).join(", ");
export default {
  y: "Kính lúp lia một vòng qua người để tìm, kính vòng lên ngang mặt thì người ngả ra nhường, kính về chỗ thì đứng thẳng lại",
  spec: spec(940, {
    kinh: { o: "13 13", tx: `${moc((v) => v.x)}, 690G .15, 820G 0`, ty: `${moc((v) => v.y)}, 690O .2, 820G 0`, r: "130O -10, 290G 42, 380G 34, 590G -8, 710G 2, 820G 0", s: "130O .9, 300G 1, 590G 1.06, 700G .98, 820G 1" },
    vai: { o: "9 17", tx: "190G 0, 370O -.9, 470G -.9, 680G .1, 820G 0", r: "190G 0, 370O -4, 470G -4, 680G .8, 820G 0" },
    dau: { o: "9 4.5", tx: "190G 0, 370O -2.5, 470G -2.5, 680G .3, 820G 0", ty: "190G 0, 370O .4, 470G .4, 680G -.1, 820G 0" },
  }),
  ve: {
    outline: net("vai", VAI) + net("dau", DAU) + PHU(2),
    "outline-duo": DUO + net("vai", VAI) + net("dau", DAU) + PHU(1),
    fill: khoet(KHE, mang("vai", VAIT)) + mang("dau", DAUT) + PHUT(2),
    "fill-duo": khoet(KHE, mang("vai", VAIT, 2, 'opacity=".4"')) + mang("dau", DAUT, 2, 'opacity=".4"') + PHUT(1),
  },
};
