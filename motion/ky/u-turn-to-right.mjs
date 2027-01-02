import { soiDay, chuU, CUA, DAI, NUT } from "./u-turn-to-left.mjs";
// Sóng của roi là độ dạt ngang cộng vào chính đường dây, tiếp tuyến tính lại từ toạ độ nên cả dây uốn liền. Sóng ở tay cầm nhỏ, ra tới ngọn thì lớn.
const RONG = 13, CO = DAI - 5.5, be = (x) => (Math.abs(x) < 1 ? Math.cos((x * Math.PI) / 2) ** 2 : 0);
// song: đỉnh sóng đi được tới đâu trên dây; to: sóng cao bao nhiêu; mui, duoi: ngọn và tay cầm dời dọc dây.
export const ROI = {
  so: ["song", "to", "mui", "duoi"], nghi: "M13 18.3333h-5c-2.7613 0-5-2.2387-5-5h0c0-2.7613 2.2387-5 5-5H20.6667", chop: [21, 8.3333], canh: [[16.3333, 3.6667], [16.3333, 13]],
  day: ([song, to, mui, duoi]) => {
    const lech = (x) => to * (0.35 + 0.65 * Math.max(0, x / DAI) ** 1.5) * (be((x - song) / RONG) - 0.55 * be((x - song + RONG * 1.15) / RONG)), goc = (x) => { const [p, q] = chuU(x), g = x < 5 ? 0 : x > CUA ? Math.PI : (x - 5) / 5, l = lech(x); return [8 - p - l * Math.sin(g), 13.3333 + q + l * Math.cos(g)]; };
    const [a, b] = [goc(CO - 0.01), goc(CO + 0.01)], co = goc(CO); // 5,5 đơn vị sau mũi luôn thẳng nên cánh không bao giờ khép sát thân
    return { C: (x) => (x < CO ? goc(x) : [0, 1].map((i) => co[i] + ((b[i] - a[i]) / 0.02) * (x - CO))), dau: duoi, cuoi: DAI + mui, nut: song + RONG > 6 && song - RONG * 2.15 < CUA - 1 ? [5, 5 + (5 * Math.PI) / 3, 5 + (10 * Math.PI) / 3, CUA, CO] : [...NUT, CO] };
  },
};
export const quat = (dur, moc, nac) => soiDay(dur, ROI, moc, nac);
export default {
  y: "Quất roi: tay cầm ở đuôi giật một cái, một làn sóng chạy từ đuôi vòng qua khúc cong, càng ra ngọn càng lớn, hất bổng ngọn roi lên rồi quất đét xuống, mũi vọt tới trước, ngọn nẩy lên một cái rồi dây nằm yên",
  ...quat(860, {
    song: "0L 0, 1L -12, 50L -8, 385L 48, 740L 48, 741L 0", to: "0L 0, 1L 3, 415L 3, 590S -.9, 740S 0", mui: "110S -.8, 265L -.8, 385S 1.75, 410L 1.75, 540S 0", duoi: "90S -1.4, 180S .9, 300S 0", cup: "215L 0, 305S 8, 415S -8, 440L -8, 630S 0",
  }, [1, 0.5, 0.5, 0.8]),
};
