import { spec, net, mang, khoet, den } from "./_dung.mjs";
const TAM = "M14.3973 11.2933 11.2307 9.4453a.8173.8173 0 0 0-1.2293.7067v3.6947c0 .6307.6853 1.024 1.2293.7067l3.1667-1.848a.8173.8173 0 0 0 0-1.4133Z", TAMD = "M15.0773 11.1173 11.12 8.8093a1.02 1.02 0 0 0-1.536.8827v4.6147c0 .788.856 1.28 1.536.8827l3.956-2.308a1.02 1.02 0 0 0 0-1.764";
const VIEN = "M5 20.3333h14a2.6667 2.6667 0 0 0 2.6667-2.6667v-11.3333a2.6667 2.6667 0 0 0-2.6667-2.6667H5a2.6667 2.6667 0 0 0-2.6667 2.6667v11.3333a2.6667 2.6667 0 0 0 2.6667 2.6667", KE = ["M2.3333 7.6667h19.3333", "M2.3333 16.3333h19.3333"];
// Hai mép phim: vách ngăn lỗ cách nhau đúng 3,75 (Fill Duo: khe cách nhau 4,25). Vẽ thêm vách ngoài khung rồi cắt theo khung, phim đi trọn một bước là trùng khít hình cũ.
const VACH = [2, 7, 12, 17, 22, 27, 32], vach = () => VACH.map((x) => net("phim", `M${x} 3.6667v4`) + net("phim", `M${x} 16.3333v4`)).join("");
const TRONG = den("khung", `M-26.6667-26.6667H53.3333V53.3333H-26.6667z${VIEN}`, 'fill-rule="evenodd"');
const phim = (c) => khoet(TRONG, c, "p");
const o = "12 12", chay = (d) => `140O 1.2, 160G 1.2, 435S -${2.6667 * d + 0.4}, 560G -${2.6667 * d}`;
const NEN = ["M2.3333 6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667h14a2.6667 2.6667 0 0 1 2.6667 2.6667v1.3333H2.3333z", "M2.3333 17.6667a2.6667 2.6667 0 0 0 2.6667 2.6667h14a2.6667 2.6667 0 0 0 2.6667-2.6667v-1.3333H2.3333z"];
const HANG = ["M5 4.6667H19C19.9187 4.6667 20.6667 5.4147 20.6667 6.3333V6.6667H3.3333V6.3333C3.3333 5.4147 4.0813 4.6667 5 4.6667", "M3.3333 17.3333H20.6667V17.6667C20.6667 18.5853 19.9187 19.3333 19 19.3333H5C4.0813 19.3333 3.3333 18.5853 3.3333 17.6667"];
const KHOI = "M19 2.6667H5A3.6667 3.6667 0 0 0 1.3333 6.3333v11.3333A3.6667 3.6667 0 0 0 5 21.3333h14A3.6667 3.6667 0 0 0 22.6667 17.6667v-11.3333A3.6667 3.6667 0 0 0 19 2.6667";
const KHED = [-0.3333, 5.3333, 11, 16.6667, 22.3333, 28, 33.6667].map((x) => den("khe", `M${x} 0h2v6.6667h-2zM${x} 17.3333h2v6.6667h-2z`)).join("") + '<path data-part="khung" fill="#fff" d="M-12-12H3.3333V36H-12zM20.6667-12H36V36H20.6667z"/>';
export default {
  y: "Cuộn phim lùi lại một chút rồi hai hàng lỗ chạy ngang đúng hai ô và khựng lại, khung giật theo, nút phát được trớn lao tới",
  spec: spec(860, {
    khung: { o, tx: "195L 0, 385S -.85, 435G -.85, 590G .2667, 720G 0" },
    // deu: hàng lỗ dừng ở bước lặp kế tiếp, hình trùng khít, chỉ răng cưa mép khác đi.
    phim: { o, deu: 360, up: "khung", tx: chay(3.75) },
    // Fill Duo: khe chui vào sau hai cạnh khung (rộng 1,5 như nét viền), nên góc bo luôn nguyên vẹn.
    khe: { o, deu: 360, up: "khung", tx: chay(4.25) },
    play: { o: "10 12", up: "khung", tx: "185L 0, 370S -2.1333, 415L -2.1333, 515F 2.5333, 555O 3.0667, 580G 3.0667, 735G -.2, 820G 0", sx: "185L 1, 370S .84, 415L .84, 510F 1.12, 565O 1, 735G 1" },
  }, { tron: true }),
  ve: {
    outline: mang("play", TAM, 2) + phim(vach()) + net("khung", VIEN) + KE.map((d) => net("khung", d)).join(""),
    "outline-duo": NEN.map((d) => mang("khung", d, 2, 'opacity=".3"')).join("") + mang("play", TAM) + phim(vach()) + net("khung", VIEN) + KE.map((d) => net("khung", d)).join(""),
    fill: khoet(HANG.map((d) => den("khung", d)).join("") + den("play", TAM), mang("khung", KHOI)) + phim(VACH.map((x) => mang("phim", `M${x - 1} 4h2v3.3333h-2zM${x - 1} 16.6667h2v3.3333h-2z`)).join("")),
    "fill-duo": mang("khung", "M1.3333 6.6667h21.3333v10.6667H1.3333z", 2, 'opacity=".4"') + mang("play", TAMD) + khoet(KHED, mang("khung", "M1.3333 6.6667V6.3333A3.6667 3.6667 0 0 1 5 2.6667H19A3.6667 3.6667 0 0 1 22.6667 6.3333V6.6667zM1.3333 17.3333V17.6667A3.6667 3.6667 0 0 0 5 21.3333H19A3.6667 3.6667 0 0 0 22.6667 17.6667V17.3333z")),
  },
};
