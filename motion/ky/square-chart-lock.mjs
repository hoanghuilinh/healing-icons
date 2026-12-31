import { spec, net, mang, den } from "./_dung.mjs";
import { bieuDo, veChart } from "./square-chart-heart.mjs";
const CANG = "M17 5V3C17 1.896 17.896 1 19 1C20.104 1 21 1.896 21 3V5", KHOA = "M21.6667 5H16.3333C15.5973 5 15 5.5973 15 6.3333V8.3333C15 9.0693 15.5973 9.6667 16.3333 9.6667H21.6667C22.4027 9.6667 23 9.0693 23 8.3333V6.3333C23 5.5973 22.4027 5 21.6667 5Z";
const KHOAT = "M16.3333 4h5.3333A2.3333 2.3333 0 0 1 24 6.3333v2A2.3333 2.3333 0 0 1 21.6667 10.6667h-5.3333a2.3333 2.3333 0 0 1-2.3333-2.3333v-2A2.3333 2.3333 0 0 1 16.3333 4Z";
const lo = (p, d, w) => den(p, d, `stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
export const O = { x: -1.3333, tren: 11.4051, phai: 13.6667 };
const DUR = 920, MO = 165, T = 455, S = T - MO;
/** Mở khoá thì mỗi cột nhảy một nhịp riêng, khoá sập (s ms sau lúc mở) thì cả ba về đúng chỗ cùng lúc rồi giật thêm một cái. n: ba cột, mỗi cột [lần nhảy một, lần nhảy hai, cú giật]. */
export const nhayRieng = (s, n) => ({ cao: [1, 1, 1], nhip: n.map(([a, b, g], i) => [[s * 0.4 + i * 8, "O", a], [s - 70, "G", b], [s, "F", 0], [s + 70, "O", g], [s + 215, "G", 0]]) });
export default {
  y: "Càng khoá bật mở thì ba cột được thả, mỗi cột nhảy lên xuống một kiểu, khung chùng xuống, càng sập lại thì cả ba bị khoá đứng khựng về đúng số cũ, khung bị giật lên rồi yên",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: MO, ...nhayRieng(S, [[2.6, -2.4, -0.9], [-4.2, 0.9, -1.4], [0.5, -1.9, -0.8]]),
      nghieng: 1.6, keo: [0, 1.25], nhipK: [[125, "O", 1], [S - 75, "L", 1], [S, "F", 0], [S + 70, "O", -0.75], [S + 215, "G", 0.2], [S + 320, "G", 0]],
      // Khung sát mép trái: lúc động giữ lùi vào 0,16, bị giật nghiêng lên thì dời thêm sang phải.
      khung: { tx: `2L .16, ${T}L .16, ${T + 70}O .5, ${T + 215}G .16, 918.6L .16, 919.3L 0` },
      rut: { tren: `90L 0, 230O .6, ${T + 70}L .6, ${T + 215}G 0`, phai: `90L 0, 230O .5, 385L .5, ${T + 70}O 1.3, ${T + 215}G 0` },
    }),
    // Khoá chạm mép trên và mép phải: lúc động giữ lùi vào 0,16, mở càng thì hạ xuống lấy chỗ.
    khoa: { o: "19 10.6667", tx: `2L -.16, 50G -.3, 120L -.3, 230O -.75, 385L -.75, ${T}F -.4, 720G -.3, 820G -.16, 918.6L -.16, 919.3L 0`, ty: `2L .16, 130L .16, 270O 1.1, 385L 1.1, ${T}F .3, 720G .16, 918.6L .16, 919.3L 0`, sy: `120O .84, 280O .96, 385L .96, ${T}F .93, 530O .82, 570G .84, 740G 1`, sx: `120O 1, ${T}L 1, 530O .97, 740G 1` },
    cang: { o: "21 5", up: "khoa", r: `120G 0, 300P 46, 360L 46, ${T}F 0` },
  }, { tron: true }),
  ve: veChart({
    ...O, ho: lo("cang", CANG, 5) + lo("khoa", KHOAT, 3), hoT: lo("cang", CANG, 5.6) + lo("khoa", KHOAT, 3.6),
    khuyet: "M12 4.3333C12.2509 4.3333 12.3407 4.6377 12.2803 4.7969C12.0991 5.2745 12 5.7923 12 6.3333V8.3333C12 10.7267 13.9401 12.6667 16.3333 12.6667H30V0H12Z",
    khuyetT: "M13.2347 3.3333C12.472 4.1186 12 5.18 12 6.3333v2c0 2.3893 1.944 4.3333 4.3333 4.3333H30V0H13.2347Z",
    khuyetD: "M13.2068 3.3333C12.4593 4.1116 12 5.1684 12 6.3333V8.3333C12 10.7262 13.9405 12.6667 16.3333 12.6667H30V0H13.2068Z",
  }, (c, s) => (/fill/.test(s) ? net("cang", CANG, c) + mang("khoa", KHOAT, c) : (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c))),
};
