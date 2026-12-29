import { spec, net, den } from "./_dung.mjs";
import { gap, khung, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
// Dấu cấm dùng chung cho các họ (folder-ban, user-ban...): vòng tròn bán kính 3,25 và một vạch chéo, tâm (x, y); ở cả bốn style hình như nhau.
export const VONG = (x, y) => `M${x} ${y - 3.25}a3.25 3.25 0 1 0 0 6.5a3.25 3.25 0 1 0 0-6.5`;
export const VACH = (x, y) => `M${x - 2.298} ${y + 2.298}l4.596-4.596`;
export const veCam = (x, y, c) => net("dau", VONG(x, y), c) + net("vach", VACH(x, y), c);
/** Vạch quay lùi `da` độ lấy đà rồi nhanh dần tới lúc T thì sập đúng vị trí chặn (nửa vòng, vì một phần tư vòng thì vạch nằm ngược hướng), quá 11 độ rồi yên. Nhanh dần đều tay để không khung nào quay quá 21 độ. */
export const chan = (dur, x, y, T, { da = 24, L0 = T - 270 } = {}) => {
  const em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u);
  const doan = [[0, 0], [L0 - 30, -da, em], [L0, -da, em], [T, 180, (u) => u ** 1.5], [T + 65, 191, em], [T + 195, 177.5, muot], [T + 310, 180, muot]];
  return khung(dur, `${x} ${y}`, "dau", (t) => { const i = doan.findIndex((m) => t <= m[0]); if (i < 0) return { r: 180 }; if (!i) return { r: 0 }; const [a, u] = doan[i - 1], [b, v, e] = doan[i]; return { r: u + (v - u) * e((t - a) / (b - a)) }; }, [T]);
};
const VIEN = "M15.25 7.876V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H8.169", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H9.422", L2T = "M5.75 9.75H8.75";
const HO = den("dau", "M14 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"), DUR = 860, T = 440;
// Dấu sát mép 18 nên lúc động giữ lùi vào 0,12: trình duyệt vẽ hình đang chạy nhoè thêm 0,1.
const lui = (gi) => `145O -.12, ${T}L -.12, ${gi}, 760G -.12, 858.6L -.12, 859.3L 0`;
export default {
  y: "Vạch cấm quay lùi lấy đà rồi quét nửa vòng, sập mạnh vào vị trí chặn làm vòng tròn giật lên, trang giấy bị hích ngả ra, góc giấy gập hé lên rồi khép lại",
  spec: spec(DUR, {
    than: { o: "9 17", r: `${T}L 0, 545O -5, 680G .9, 810G 0`, tx: `${T}L 0, 545O -.3, 680G 0` },
    ...gap(DUR, `${T + 5}L 1, 560O .44, 695G 1.07, 810G 1`),
    dau: { o: "14 14", s: `145O .88, 170L .88, ${T}G 1, 505O 1.08, 640G .97, 760G 1`, tx: lui("505O -.78, 640G -.05"), ty: lui("505O -.7, 640G -.12") },
    vach: { ...chan(DUR, 14, 14, T), deu: 180 },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + veCam(14, 14, 2),
    "outline-duo": nenDuo(HO + den("than", "M14 8.6a5.4 5.4 0 1 0 0 10.8a5.4 5.4 0 1 0 0-10.8") + den("than", "M9 16.4L8.72 15.5H18V18H9z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + veCam(14, 14, 1),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2T)) + veCam(14, 14, 2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2T) + veCam(14, 14, 1),
  },
};
