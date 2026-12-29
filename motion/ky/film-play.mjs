import { spec, net, mang, khoet, den } from "./_dung.mjs";
const TAM = "M10.798 8.47 8.423 7.084a.613.613 0 0 0-.922.53v2.771c0 .473.514.768.922.53l2.375-1.386a.613.613 0 0 0 0-1.06Z", TAMD = "M11.308 8.338 8.34 6.607a.765.765 0 0 0-1.152.662v3.461c0 .591.642.96 1.152.662l2.967-1.731a.765.765 0 0 0 0-1.323";
const VIEN = "M3.75 15.25h10.5a2 2 0 0 0 2-2v-8.5a2 2 0 0 0-2-2H3.75a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2", KE = ["M1.75 5.75h14.5", "M1.75 12.25h14.5"];
// Hai mép phim: vách ngăn lỗ cách nhau đúng 3,75 (Fill Duo: khe cách nhau 4,25). Vẽ thêm vách ngoài khung rồi cắt theo khung, phim đi trọn một bước là trùng khít hình cũ.
const VACH = [1.5, 5.25, 9, 12.75, 16.5, 20.25, 24], vach = () => VACH.map((x) => net("phim", `M${x} 2.75v3`) + net("phim", `M${x} 12.25v3`)).join("");
const TRONG = den("khung", `M-20-20H40V40H-20z${VIEN}`, 'fill-rule="evenodd"');
const phim = (c) => khoet(TRONG, c, "p");
const o = "9 9", chay = (d) => `140O .9, 160G .9, 435S -${2 * d + 0.3}, 560G -${2 * d}`;
const NEN = ["M1.75 4.75a2 2 0 0 1 2-2h10.5a2 2 0 0 1 2 2v1H1.75z", "M1.75 13.25a2 2 0 0 0 2 2h10.5a2 2 0 0 0 2-2v-1H1.75z"];
const HANG = ["M3.75 3.5H14.25C14.939 3.5 15.5 4.061 15.5 4.75V5H2.5V4.75C2.5 4.061 3.061 3.5 3.75 3.5", "M2.5 13H15.5V13.25C15.5 13.939 14.939 14.5 14.25 14.5H3.75C3.061 14.5 2.5 13.939 2.5 13.25"];
const KHOI = "M14.25 2H3.75A2.75 2.75 0 0 0 1 4.75v8.5A2.75 2.75 0 0 0 3.75 16h10.5A2.75 2.75 0 0 0 17 13.25v-8.5A2.75 2.75 0 0 0 14.25 2";
const KHED = [-0.25, 4, 8.25, 12.5, 16.75, 21, 25.25].map((x) => den("khe", `M${x} 0h1.5v5h-1.5zM${x} 13h1.5v5h-1.5z`)).join("") + '<path data-part="khung" fill="#fff" d="M-9-9H2.5V27H-9zM15.5-9H27V27H15.5z"/>';
export default {
  y: "Cuộn phim lùi lại một chút rồi hai hàng lỗ chạy ngang đúng hai ô và khựng lại, khung giật theo, nút phát được trớn lao tới",
  spec: spec(860, {
    khung: { o, tx: "195L 0, 385S -.9, 435G -.9, 590G .2, 720G 0" },
    // deu: hàng lỗ dừng ở bước lặp kế tiếp, hình trùng khít, chỉ răng cưa mép khác đi.
    phim: { o, deu: 360, up: "khung", tx: chay(3.75) },
    // Fill Duo: khe chui vào sau hai cạnh khung (rộng 1,5 như nét viền), nên góc bo luôn nguyên vẹn.
    khe: { o, deu: 360, up: "khung", tx: chay(4.25) },
    play: { o: "7.5 9", up: "khung", tx: "185L 0, 370S -1.6, 415L -1.6, 515F 1.9, 555O 2.3, 580G 2.3, 735G -.15, 820G 0", sx: "185L 1, 370S .84, 415L .84, 510F 1.12, 565O 1, 735G 1" },
  }, { tron: true }),
  ve: {
    outline: mang("play", TAM, 2) + phim(vach()) + net("khung", VIEN) + KE.map((d) => net("khung", d)).join(""),
    "outline-duo": NEN.map((d) => mang("khung", d, 2, 'opacity=".3"')).join("") + mang("play", TAM) + phim(vach()) + net("khung", VIEN) + KE.map((d) => net("khung", d)).join(""),
    fill: khoet(HANG.map((d) => den("khung", d)).join("") + den("play", TAM), mang("khung", KHOI)) + phim(VACH.map((x) => mang("phim", `M${x - 0.75} 3h1.5v2.5h-1.5zM${x - 0.75} 12.5h1.5v2.5h-1.5z`)).join("")),
    "fill-duo": mang("khung", "M1 5h16v8H1z", 2, 'opacity=".4"') + mang("play", TAMD) + khoet(KHED, mang("khung", "M1 5V4.75A2.75 2.75 0 0 1 3.75 2H14.25A2.75 2.75 0 0 1 17 4.75V5zM1 13V13.25A2.75 2.75 0 0 0 3.75 16H14.25A2.75 2.75 0 0 0 17 13.25V13z")),
  },
};
