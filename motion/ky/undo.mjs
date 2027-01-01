import { soiDay } from "./u-turn-to-left.mjs";
// Cành cây: gốc cắm ở đầu phải, hướng của từng chỗ trên cành là hướng lúc nghỉ cộng phần uốn, cộng dồn từ gốc ra nên cành dài không đổi, cong liền.
const RAD = Math.PI / 180, B = [[[21.6667, 14.9999], [20.4044, 11.1299], [16.8334, 8.3334], [12.6667, 8.3334]], [[12.6667, 8.3334], [8.6588, 8.3334], [5.3942, 10.8874], [3.9898, 14.4917]]], MAU = 48;
const bez = (P, u) => [0, 1].map((k) => (1 - u) ** 3 * P[0][k] + 3 * (1 - u) ** 2 * u * P[1][k] + 3 * (1 - u) * u * u * P[2][k] + u ** 3 * P[3][k]);
const DIEM = B.flatMap((P, i) => Array.from({ length: MAU + (i ? 1 : 0) }, (_, j) => bez(P, j / MAU))), KHUC = DIEM.slice(1).map(([x, y], i) => { const a = x - DIEM[i][0], b = y - DIEM[i][1]; return [Math.hypot(a, b), Math.atan2(b, a)]; });
const DAI = [0]; for (const [l] of KHUC) DAI.push(DAI.at(-1) + l);
const TONG = DAI.at(-1);
// goc: cả cành ngả quanh gốc; cong: cành uốn đều; ngon: riêng phía ngọn uốn thêm (độ, dương là duỗi lên, âm là gập xuống); choi: cả cành nhổm theo đà, sang trái là âm (đơn vị, chỉ bản tự do).
export const CANH = {
  so: ["goc", "cong", "ngon", "choi"], nghi: "M21.6667 14.9999c-1.2623-3.87-4.8333-6.6665-9-6.6665-4.0079 0-7.2725 2.554-8.6769 6.1583", chop: [3, 15], canh: [[3, 9], [9, 15]], ngan: 0.35,
  day: ([goc, cong, ngon, choi]) => {
    const P = [[DIEM[0][0] + choi, DIEM[0][1]]]; KHUC.forEach(([l, g], i) => { const w = (DAI[i] + l / 2) / TONG, h = g + (goc + cong * w + ngon * w ** 3) * RAD; P.push([P[i][0] + l * Math.cos(h), P[i][1] + l * Math.sin(h)]); });
    return { C: (x) => { const i = Math.max(0, DAI.findIndex((d, j) => j < KHUC.length && x <= DAI[j + 1])), j = x > TONG ? KHUC.length - 1 : i, u = (x - DAI[j]) / KHUC[j][0]; return [0, 1].map((k) => P[j][k] + (P[j + 1][k] - P[j][k]) * u); }, dau: 0, cuoi: TONG, nut: [TONG / 3, (2 * TONG) / 3] };
  },
};
export const canhCay = (dur, moc, nac) => soiDay(dur, CANH, moc, nac);
export default {
  y: "Cành cây bật về: đầu cành bị tay kéo ngược tới trước một chút cho căng, tuột tay thì cả cành quật phắt về bên trái, ngọn gập sâu xuống, rồi dội lên, rung thêm một nhịp nhỏ và đứng yên",
  ...canhCay(900, {
    goc: "165S 4, 200L 4, 385S -13, 420L -13, 560S 3, 690S -1, 800S 0", cong: "165S 8, 205L 8, 400S -12, 430L -12, 580S 4, 710S -1, 820S 0", ngon: "165S 8, 225L 8, 320S 12, 430S -20, 450L -20, 600S 8, 730S 0",
  }, [1.2, 2.2, 4, 1]),
};
