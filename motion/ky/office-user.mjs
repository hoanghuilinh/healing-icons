import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const NHA = "M3.25 16.25V4.88C3.25 4.495 3.471 4.144 3.819 3.978L8.569 1.706C8.842 1.576 9.159 1.576 9.432 1.706L14.182 3.978C14.529 4.144 14.751 4.495 14.751 4.88V6.9647", DAT = "M7.9288 16.25H1.75";
const NEN = "m8.793,14.8516c.4032-1.1575,1.2114-2.084,2.2241-2.6704-.326-.48-.5171-1.0586-.5171-1.6812,0-1.6543,1.3457-3,3-3,.4478,0,.869.1052,1.251.282v-2.9021c0-.3848-.222-.7358-.569-.9019l-4.75-2.272c-.273-.1301-.59-.1301-.863,0L3.819,3.978c-.348.166-.569.5171-.569.9019v11.3701h5.4501c-.0867-.4629-.0655-.9438.0928-1.3984Z";
// Bản tô: toà nhà vẽ xuống tới 16.6 nằm trong dải mặt đất, nên nghiêng 4 độ vẫn không hở chân.
const NHAT = "m8.793,14.8516c.4032-1.1575,1.2114-2.084,2.2241-2.6704-.326-.48-.5171-1.0586-.5171-1.6812,0-1.6543,1.3457-3,3-3,.7715,0,1.4689.3008,2.001.781v-3.4011c0-.6694-.3906-1.2891-.9951-1.5786l-4.7515-2.2725c-.4795-.228-1.0288-.2275-1.5093.0005L3.4956,3.3013c-.605.2886-.9956.9082-.9956,1.5786V16.6H8.8025V16.6189C8.6055 16.0503 8.5915 15.4303 8.7930 14.8516Z", DATT = "M8.9661 17c-.2-.3872-.31-.8118-.3298-1.2391H8V15.5H1.75a.75.75 0 0 0 0 1.5Z";
const tron = (r) => `M13.5 ${10.5 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
const VAI = "m15.6011,17h-4.2021c-.4067,0-.7905-.1987-1.0273-.5317-.2324-.3276-.293-.7476-.1621-1.123.4883-1.4023,1.8105-2.3452,3.2905-2.3452s2.8022.9429,3.291,2.3457c.1304.375.0698.7949-.1626,1.1226-.2368.333-.6206.5317-1.0273.5317Z";
// Năm ô cửa sổ, thứ tự sáng từ ô gần người nhất lan ra xa.
const O = [["o1", 11.75, 7], ["o2", 9, 7], ["o3", 9, 10.25], ["o4", 6.25, 7], ["o5", 6.25, 10.25]];
const cuaSo = (f) => O.map(([n, x, y]) => f(n, `M${x} ${y + 0.25}V${y - 0.25}`)).join("");
// Ở bản Fill, hai cột cửa sổ ngoài cách xa hơn 0,5 (đúng hình gốc), ô sát người liền với khoảng hở quanh đầu.
const TO = { o1: ["f1", 12.25], o4: ["f4", 5.75], o5: ["f5", 5.75] };
const LO = O.map(([n, x, y]) => `<path data-part="${TO[n]?.[0] ?? n}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="M${TO[n]?.[1] ?? x} ${y + 0.25}V${y - 0.25}"/>`).join("");
const HO = den("dau", tron(2.7)) + den("vai", VAI, 'stroke="#000" stroke-width="2.6"');
const nguoi = (c) => khoet(den("dau", tron(2.42)), mang("vai", VAI, c), "v") + mang("dau", tron(1.5), c);
export default {
  y: "Người nhỏ cúi đầu rụt vai, đèn các ô cửa sổ thu lại, rồi ngẩng phắt lên hích toà nhà nghiêng đi, các ô cửa sổ bật sáng lần lượt từ gần ra xa",
  spec: spec(900, {
    dau: { o: "13.5 10.5", ty: "160G 1.15, 210G 1.15, 390G -.85, 450G -.85, 620O .1, 760G 0", tx: "160G -.4, 210G -.4, 390G .5, 450G .5, 620G 0" },
    vai: { o: "13.5 17", sy: "160G .9, 210G .9, 390G .93, 450G .93, 620O 1, 760G 1" },
    nha: { o: "3.25 16.25", r: "262L 0, 415S -4.5, 470L -4.5, 625F 0, 690O .9, 830G 0" },
    ...Object.fromEntries(O.flatMap(([n, x, y], i) => { const t = 300 + i * 50; return [[n, x], TO[n] ?? [n, x]].map(([n, x]) => [n, { o: `${x} ${n === "f1" ? 8 : y}`, up: "nha", s: `${40 + i * 15}L 1, ${160 + i * 15}O .62, ${t}L .62, ${t + 110}O 1.13, ${t + 260}G 1` }]); })),
  }, { tron: true }),
  ve: {
    outline: net("dat", DAT) + net("nha", NHA) + cuaSo((n, d) => net(n, d)) + nguoi(2),
    "outline-duo": mang("nha", NEN, 2, 'opacity=".3"') + net("dat", DAT) + net("nha", NHA) + cuaSo((n, d) => net(n, d)) + nguoi(1),
    fill: khoet(HO + LO, mang("nha", NHAT) + mang("dat", DATT)) + nguoi(2),
    "fill-duo": khoet(HO, mo(0.4, mang("nha", NHAT, 2), mang("dat", DATT, 2))) + cuaSo((n, d) => net(n, d)) + nguoi(1),
  },
};
