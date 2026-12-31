import { spec, net, den } from "./_dung.mjs";
import { gap, khung, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
// Dấu cấm dùng chung cho các họ (folder-ban, user-ban...): vòng tròn bán kính 3,25 và một vạch chéo, tâm (x, y); ở cả bốn style hình như nhau.
export const VONG = (x, y) => `M${x} ${y - 4.3333}a4.3333 4.3333 0 1 0 0 8.6667a4.3333 4.3333 0 1 0 0-8.6667`;
export const VACH = (x, y) => `M${x - 3.064} ${y + 3.064}l6.128-6.128`;
export const veCam = (x, y, c) => net("dau", VONG(x, y), c) + net("vach", VACH(x, y), c);
/** Vạch quay lùi `da` độ lấy đà rồi nhanh dần tới lúc T thì sập đúng vị trí chặn (nửa vòng, vì một phần tư vòng thì vạch nằm ngược hướng), quá 11 độ rồi yên. Nhanh dần đều tay để không khung nào quay quá 21 độ. */
export const chan = (dur, x, y, T, { da = 24, L0 = T - 270 } = {}) => {
  const em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u);
  const doan = [[0, 0], [L0 - 30, -da, em], [L0, -da, em], [T, 180, (u) => u ** 1.5], [T + 65, 191, em], [T + 195, 177.5, muot], [T + 310, 180, muot]];
  return khung(dur, `${x} ${y}`, "dau", (t) => { const i = doan.findIndex((m) => t <= m[0]); if (i < 0) return { r: 180 }; if (!i) return { r: 0 }; const [a, u] = doan[i - 1], [b, v, e] = doan[i]; return { r: u + (v - u) * e((t - a) / (b - a)) }; }, [T]);
};
const VIEN = "M20.3333 10.5013V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H10.892", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H12.5627", L2T = "M7.6667 13H11.6667";
const HO = den("dau", "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667"), DUR = 860, T = 440;
// Dấu sát mép 24 nên lúc động giữ lùi vào 0,12: trình duyệt vẽ hình đang chạy nhoè thêm 0,1.
const lui = (gi) => `145O -.16, ${T}L -.16, ${gi}, 760G -.16, 858.6L -.16, 859.3L 0`;
export default {
  y: "Vạch cấm quay lùi lấy đà rồi quét nửa vòng, sập mạnh vào vị trí chặn làm vòng tròn giật lên, trang giấy bị hích ngả ra, góc giấy gập hé lên rồi khép lại",
  spec: spec(DUR, {
    than: { o: "12 22.6667", r: `${T}L 0, 545O -5, 680G .9, 810G 0`, tx: `${T}L 0, 545O -.4, 680G 0` },
    ...gap(DUR, `${T + 5}L 1, 560O .44, 695G 1.07, 810G 1`),
    dau: { o: "18.6667 18.6667", s: `145O .88, 170L .88, ${T}G 1, 505O 1.08, 640G .97, 760G 1`, tx: lui("505O -1.04, 640G -.0667"), ty: lui("505O -.9333, 640G -.16") },
    vach: { ...chan(DUR, 18.6667, 18.6667, T), deu: 180 },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + veCam(18.6667, 18.6667, 2),
    "outline-duo": nenDuo(HO + den("than", "M18.6667 11.4667a7.2 7.2 0 1 0 0 14.4a7.2 7.2 0 1 0 0-14.4") + den("than", "M12 21.8667L11.6267 20.6667H24V24H12z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + veCam(18.6667, 18.6667, 1),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2T)) + veCam(18.6667, 18.6667, 2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2T) + veCam(18.6667, 18.6667, 1),
  },
};
