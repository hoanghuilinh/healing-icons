import { spec, net, mang, den, AN, khoet } from "./_dung.mjs";
import { bongTron } from "./msg-check.mjs";
const BUT = "M18.3945 21.6056L22.6095 17.3907C23.1301 16.87 23.1301 16.0257 22.6095 15.5051L21.8284 14.724C21.3077 14.2033 20.4635 14.2033 19.9428 14.724L15.7279 18.9389L14.6668 22.6668L18.3945 21.6056Z";
const BUTT = "M23.1571 14.6396L22.9335 14.416L22.7099 14.1924C21.9188 13.3996 20.5971 13.3199 19.6967 13.9513C19.4224 14.1436 19.1976 14.404 18.9619 14.6396L15.1948 18.4065C15.0873 18.514 15.006 18.6441 14.9565 18.7873L13.7287 22.3485C13.6036 22.7105 13.6961 23.1116 13.9669 23.3817C14.1577 23.5725 14.4129 23.6747 14.674 23.6747C14.7833 23.6747 14.8935 23.6571 15.0001 23.62L18.5613 22.3921C18.7045 22.3427 18.8348 22.2613 18.9421 22.1539L23.1569 17.9391C23.5977 17.4983 23.8405 16.9124 23.8405 16.2893C23.8405 15.6656 23.5979 15.0797 23.1571 14.6396Z";
const lo = (part, day) => den(part, BUTT, `stroke="#000" stroke-width="${day}" stroke-linejoin="round"`);
// Cùng động từ với message-pen: ngòi viết một gợn từ trái sang phải trong khoảng trống góc dưới phải, nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N] = [140, 480, 24], n2 = (v) => +v.toFixed(2);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { t: Math.round(T0 + (T1 - T0) * u), x: 14.2 + 3.5333 * e, y: 22.8267 - 0.5867 * (1 - Math.cos(2 * Math.PI * e)), r: 2 - 26.6 * Math.min(1, e * 1.05) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.6667, het = 1 - lui / dai[N];
const MUC = net("muc", "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"), 1, AN);
const B = {
  khung: "M21.5241 10.3959C20.7589 5.8223 16.7916 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6615 2.3333 12C2.3333 13.7584 2.8107 15.4027 3.6307 16.8225C4.204 17.8971 3.56 20.4388 2.3333 21.6667C4 21.7572 6.196 21.0039 7.1773 20.3692C7.8293 20.7455 8.8627 21.2441 10.216 21.5C10.4125 21.5371 10.6169 21.5524 10.8184 21.5755",
  // Một lỗ đi theo bút, một lỗ đi theo thân (hẹp hơn chút) để mép thân không lòi góc nhọn khi bút dựng lên.
  ho: lo("but", 4) + lo("than", 3.6),
  phu: (c) => (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c),
  phut: (c) => mang("but", BUTT, c),
};
// Nền Outline Duo lấy đúng nền gốc đã khoét sẵn, đi theo thân, để không lòi khỏi hai đầu nét lúc dấu nhỏ hay nhấc.
const NEN = "M12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 13.7587 2.8107 15.4027 3.6307 16.8227C4.204 17.8973 3.56 20.4387 2.3333 21.6667C4 21.7573 6.196 21.004 7.1773 20.3693C7.8293 20.7453 8.8627 21.244 10.216 21.5C10.3826 21.5316 10.5858 21.586 10.8 21.6433C11.1315 21.7321 11.4892 21.828 11.7782 21.8569L12.8425 18.1176C12.9823 17.6263 13.2453 17.1788 13.6065 16.8176L17.8215 12.6027C18.7235 11.7007 19.924 11.2795 21.1051 11.339C21.4177 11.3548 21.4651 11.3314 21.6447 11.3431C21.3071 6.3108 17.1179 2.3333 12 2.3333Z";
const ve = { ...bongTron(B), "outline-duo": khoet(B.ho, mang("than", NEN, 2, 'opacity=".3"')) + net("than", B.khung) + B.phu(1) };
export default {
  y: "Bút viết một nét gợn dưới góc bong bóng tròn, đuôi bút dựng lên hích bong bóng lăn quanh tâm, đuôi quất theo, rồi bút nhấc về chỗ, bong bóng lăn trả và yên",
  spec: spec(900, {
    but: { o: "14.6667 22.6667", tx: `${moc((v) => v.x - 14.6667)}, 545L 2.8667, 720G -.2, 850G 0`, ty: `${moc((v) => v.y - 22.6667)}, 545L -.4933, 620G -.6267, 760G .1067, 850G 0`, r: `${moc((v) => v.r)}, 550G -24, 720G 1, 850G 0` },
    muc: { o: "18.4 22.6667", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 525L ${n2(1 - Math.max(0, dai[N] - lui) / dai[N])}, 592G ${n2(-het)}`, op: `${T0 - 1}L 0, ${T0}L 1, 591L 1, 592L 0` },
    // Nhường chỗ cho đuôi bút đang dựng lên: lăn và nhấc nhẹ để đầu nét trên không chạm bút, đầu nét dưới không chạm vết mực.
    than: { o: "12 12", r: "175G 0, 370S -8, 580G -8, 740G 4, 870G 0", tx: "175G 0, 370S -.6667, 580G -.6667, 740G .2, 870G 0", ty: "175G 0, 340S -1, 580G -1, 740G 0" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(ve).map(([k, v]) => [k, MUC + v])),
};
