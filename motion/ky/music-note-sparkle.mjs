import { spec, net, mang, mo } from "./_dung.mjs";
// Nốt có thanh ngang cứng: cả nốt lắc quanh tâm đầu nốt, thanh ngang bập bênh quanh cuống (xiên dọc thuần nên luôn dính cuống và không đổi bề ngang).
const DUR = 900, S = (u) => (1 - Math.cos(Math.PI * u)) / 2;
// Góc thanh so với cuống, dương là đầu ngoài rũ xuống: [ms, độ].
const PHAT = [[0, 0], [60, 0], [190, -5], [240, -5], [345, 9], [460, -10], [500, -10], [660, 3], [800, 0], [DUR, 0]];
const goc = (t) => { const i = PHAT.findIndex((m, j) => j && t <= m[0]), [a, u] = PHAT[i - 1], [b, v] = PHAT[i]; return u + (v - u) * S((t - a) / (b - a)); };
const ghi = (f) => Array.from({ length: 45 }, (_, i) => `${i * 20 + 20}L ${+f(goc(i * 20 + 20)).toFixed(4)}`).join(), rad = Math.PI / 180;
const CO = "M9.615 2.382L13.115 1.905C13.715 1.823 14.25 2.29 14.25 2.896V4.627C14.25 5.127 13.881 5.55 13.385 5.618L8.75 6.25V3.373C8.75 2.873 9.119 2.45 9.615 2.382Z", CUONG = "M8.75 6.25V13.5", DAU = "M8.75 13.5A2.75 2.75 0 1 1 3.25 13.5A2.75 2.75 0 1 1 8.75 13.5Z";
const COT = "M8 3.373C8 2.4978 8.6461 1.7578 9.5131 1.6389L13.0137 1.1619C14.0644 1.0184 15 1.8359 15 2.896V4.1327C15 5.0079 14.3539 5.7479 13.4869 5.8667L9.5 6.4104L8 6.6Z", CUONGT = "M8 5V13.5H9.5V5Z", DAUT = "M9.5 13.5A3.5 3.5 0 1 1 2.5 13.5A3.5 3.5 0 1 1 9.5 13.5Z";
const NHO = "M4.493 5.742L3.547 5.427L3.231 4.48C3.129 4.174 2.622 4.174 2.52 4.48L2.204 5.427L1.258 5.742C1.105 5.793 1.001 5.936 1.001 6.098C1.001 6.26 1.105 6.403 1.258 6.454L2.204 6.769L2.52 7.716C2.571 7.869 2.714 7.972 2.875 7.972C3.036 7.972 3.18 7.868 3.23 7.716L3.546 6.769L4.492 6.454C4.645 6.403 4.749 6.26 4.749 6.098C4.749 5.936 4.646 5.793 4.493 5.742Z";
const LON = "M16.658 10.99L15.395 10.569L14.974 9.306C14.837 8.898 14.162 8.898 14.025 9.306L13.604 10.569L12.341 10.99C12.137 11.058 11.999 11.249 11.999 11.464C11.999 11.679 12.137 11.87 12.341 11.938L13.604 12.359L14.025 13.622C14.093 13.826 14.285 13.964 14.5 13.964C14.715 13.964 14.906 13.826 14.975 13.622L15.396 12.359L16.659 11.938C16.863 11.87 17.001 11.679 17.001 11.464C17.001 11.249 16.862 11.058 16.658 10.99Z";
const CHAM = "M5.25 3C5.664 3 6 2.664 6 2.25C6 1.836 5.664 1.5 5.25 1.5C4.836 1.5 4.5 1.836 4.5 2.25C4.5 2.664 4.836 3 5.25 3Z";
const dom = (c) => mang("lon", LON, c) + mang("nho", NHO, c) + mang("cham", CHAM, c), vien = net("not", CUONG) + net("co", CO) + net("not", DAU), khoi = (c) => mang("co", COT, c) + mang("not", CUONGT, c) + mang("not", DAUT, c);
const loe = (a, b, to, nho = 0.5) => ({ deu: 90, s: `${a}L 1, ${a + 140}O ${nho}, ${b}L ${nho}, ${b + 120}O ${to}, ${b + 250}G .94, ${b + 350}G 1`, r: `${a}L 0, ${a + 140}O 20, ${b}L 20, ${b + 180}S -96, ${b + 310}G -90` });
export default {
  y: "Nốt nhạc ngả sang phải rồi gõ mạnh sang trái, thanh ngang nặng nẩy bập bênh trên cuống trễ một nhịp, ánh sáng loé nối nhau từ đốm lớn dưới phải, đốm trái rồi chấm trên",
  spec: spec(DUR, {
    not: { o: "6 13.5", r: "150O 5, 190G 5, 345F -9, 385G -9, 580G 2, 760G 0", ty: "150O -.3, 190G -.3, 345F .9, 385G .9, 580G -.1, 720G 0", tx: "190G 0, 345F .5, 385G .5, 580G 0" },
    co: { o: "8.75 4.8", up: "not", r: ghi((g) => g), k: ghi((g) => g), sx: ghi((g) => 1 / Math.cos(g * rad)), sy: ghi((g) => Math.cos(g * rad)) },
    lon: { o: "14.5 11.464", ...loe(0, 345, 1.2), tx: "330L 0, 450O .3, 680G 0", ty: "330L 0, 450O .1, 680G 0" },
    nho: { o: "2.875 6.098", ...loe(80, 420, 1.24), ty: "420L 0, 540O .25, 720G 0", tx: "420L 0, 540O -.1, 720G 0" },
    cham: { o: "5.25 2.25", ...loe(150, 500, 1.4, .6), tx: "190G 0, 345F -.6, 500G -.6, 640G -.1, 760G 0" },
  }, { tron: true }),
  ve: { outline: vien + dom(2), "outline-duo": mang("co", CO, 2, 'opacity=".3"') + mang("not", DAU, 2, 'opacity=".3"') + vien + dom(1), fill: khoi(1) + dom(2), "fill-duo": mo(0.4, khoi(2)) + dom(1) },
};
