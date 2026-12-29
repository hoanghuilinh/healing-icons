import { spec, net, mang, den, AN, khoet } from "./_dung.mjs";
import { bongTron } from "./msg-check.mjs";
const BUT = "M13.7959 16.2042L16.9571 13.043C17.3476 12.6525 17.3476 12.0193 16.9571 11.6288L16.3713 11.043C15.9808 10.6525 15.3476 10.6525 14.9571 11.043L11.7959 14.2042L11.0001 17.0001L13.7959 16.2042Z";
const BUTT = "M17.3678 10.9797L17.2001 10.812L17.0324 10.6443C16.4391 10.0497 15.4478 9.98992 14.7725 10.4635C14.5668 10.6077 14.3982 10.803 14.2214 10.9797L11.3961 13.8049C11.3155 13.8855 11.2545 13.9831 11.2174 14.0905L10.2965 16.7614C10.2027 17.0329 10.2721 17.3337 10.4752 17.5363C10.6183 17.6794 10.8097 17.756 11.0055 17.756C11.0875 17.756 11.1701 17.7428 11.2501 17.715L13.921 16.7941C14.0284 16.757 14.1261 16.696 14.2066 16.6154L17.3677 13.4543C17.6983 13.1237 17.8804 12.6843 17.8804 12.217C17.8804 11.7492 17.6984 11.3098 17.3678 10.9797Z";
const lo = (part, day) => den(part, BUTT, `stroke="#000" stroke-width="${day}" stroke-linejoin="round"`);
// Cùng động từ với message-pen: ngòi viết một gợn từ trái sang phải trong khoảng trống góc dưới phải, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N] = [140, 480, 24], n2 = (v) => +v.toFixed(2);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { t: Math.round(T0 + (T1 - T0) * u), x: 10.65 + 2.65 * e, y: 17.12 - 0.44 * (1 - Math.cos(2 * Math.PI * e)), r: 2 - 26.6 * Math.min(1, e * 1.05) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.5, het = 1 - lui / dai[N];
const MUC = net("muc", "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"), 1, AN);
const B = {
  khung: "M16.1431 7.79691C15.5692 4.36671 12.5937 1.75 9 1.75C4.996 1.75 1.75 4.9961 1.75 9C1.75 10.3188 2.10801 11.552 2.72301 12.6169C3.15301 13.4228 2.67 15.3291 1.75 16.25C3 16.3179 4.647 15.7529 5.383 15.2769C5.872 15.5591 6.647 15.9331 7.662 16.125C7.8094 16.1528 7.9627 16.1643 8.1138 16.1816",
  // Một lỗ đi theo bút, một lỗ đi theo thân (hẹp hơn chút) để mép thân không lòi góc nhọn khi bút dựng lên.
  ho: lo("but", 3) + lo("than", 2.7),
  phu: (c) => (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c),
  phut: (c) => mang("but", BUTT, c),
};
// Nền Outline Duo lấy đúng nền gốc đã khoét sẵn, đi theo thân, để không lòi khỏi hai đầu nét lúc dấu nhỏ hay nhấc.
const NEN = "M9 1.75C4.996 1.75 1.75 4.996 1.75 9C1.75 10.319 2.108 11.552 2.723 12.617C3.153 13.423 2.67 15.329 1.75 16.25C3 16.318 4.647 15.753 5.383 15.277C5.872 15.559 6.647 15.933 7.662 16.125C7.78695 16.1487 7.93936 16.1895 8.10001 16.2325C8.34859 16.2991 8.61688 16.371 8.83362 16.3927L9.63184 13.5882C9.73672 13.2197 9.93398 12.8841 10.2049 12.6132L13.3661 9.45201C14.0426 8.77555 14.943 8.45963 15.8288 8.50426C16.0633 8.51608 16.0988 8.49852 16.2335 8.50735C15.9803 4.7331 12.8384 1.75 9 1.75Z";
const ve = { ...bongTron(B), "outline-duo": khoet(B.ho, mang("than", NEN, 2, 'opacity=".3"')) + net("than", B.khung) + B.phu(1) };
export default {
  y: "Bút viết một nét gợn dưới góc bong bóng tròn, đuôi bút dựng lên hích bong bóng lăn quanh tâm, đuôi quất theo, rồi bút nhấc về chỗ, bong bóng lăn trả và yên",
  spec: spec(900, {
    but: { o: "11 17", tx: `${moc((v) => v.x - 11)}, 545L 2.15, 720G -.15, 850G 0`, ty: `${moc((v) => v.y - 17)}, 545L -.37, 620G -.47, 760G .08, 850G 0`, r: `${moc((v) => v.r)}, 550G -24, 720G 1, 850G 0` },
    muc: { o: "13.8 17", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 525L ${n2(1 - Math.max(0, dai[N] - lui) / dai[N])}, 592G ${n2(-het)}`, op: `${T0 - 1}L 0, ${T0}L 1, 591L 1, 592L 0` },
    // Nhường chỗ cho đuôi bút đang dựng lên: lăn và nhấc nhẹ để đầu nét trên không chạm bút, đầu nét dưới không chạm vết mực.
    than: { o: "9 9", r: "175G 0, 370S -8, 580G -8, 740G 4, 870G 0", tx: "175G 0, 370S -.5, 580G -.5, 740G .15, 870G 0", ty: "175G 0, 340S -.75, 580G -.75, 740G 0" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(ve).map(([k, v]) => [k, MUC + v])),
};
