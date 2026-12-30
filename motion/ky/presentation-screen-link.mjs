import { spec, net, den, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
import { giaBang, hinhNguyen, veBang, VIEN as NGUYEN, TO as NGUYENT } from "./presentation-screen-check.mjs";
const VIEN = "M6.75 2.75H3.75C2.645 2.75 1.75 3.646 1.75 4.75V11.25C1.75 12.354 2.645 13.25 3.75 13.25H14.25C15.355 13.25 16.25 12.354 16.25 11.25V8.19049";
const NEN = "M15.5 7.5H15C14.4217 7.5 13.899 7.27469 13.5 6.91479C13.101 7.27469 12.5783 7.5 12 7.5H11.5C9.2944 7.5 7.5 5.7056 7.5 3.5V2.75H3.75C2.6454 2.75 1.75 3.645 1.75 4.75V11.25C1.75 12.355 2.6454 13.25 3.75 13.25H14.25C15.3546 13.25 16.25 12.355 16.25 11.25V7.45001C16.0065 7.49661 15.7568 7.5 15.5 7.5Z";
const TO = "M15.5 7.5H15H11.5C9.29317 7.5 7.5 5.70683 7.5 3.5V2.5C7.5 2.33069 7.51055 2.16382 7.53104 2H3.75C2.233 2 1 3.233 1 4.75V11.25C1 12.767 2.233 14 3.75 14H14.25C15.767 14 17 12.767 17 11.25V7.20855C16.5366 7.39647 16.0303 7.5 15.5 7.5Z";
const TOD = "m15.5,7.5h-.5c-.5783,0-1.101-.2253-1.5-.5852-.399.3599-.9217.5852-1.5.5852h-.5c-2.2056,0-4-1.7944-4-4v-1c0-.1711.0295-.3345.0505-.5h-3.8005c-1.5192,0-2.75,1.231-2.75,2.75v6.5c0,1.519,1.2308,2.75,2.75,2.75h10.5c1.5192,0,2.75-1.231,2.75-2.75v-4.0476c-.4641.1887-.969.2976-1.5.2976Z";
const M1 = "M12 5.25H11.5C10.5335 5.25 9.75 4.4665 9.75 3.5V2.5C9.75 1.5335 10.5335 0.75 11.5 0.75H12", M2 = "M15 5.25H15.5C16.4665 5.25 17.25 4.4665 17.25 3.5V2.5C17.25 1.5335 16.4665 0.75 15.5 0.75H15";
// Thanh giữa là hai nét gối lên nhau, tách về hai đầu khi dây căng: thanh dài ra mà nét vẫn đủ dày.
const G1 = "M12.25 3H13.9", G2 = "M13.1 3H14.75", xich = (c) => net("m1", M1, c) + net("m2", M2, c) + net("t1", G1, c) + net("t2", G2, c);
// Lúc động tấm bảng là hình nguyên, góc khuyết do khoảng hở 1,5 đi theo từng mắt xích khoét ra (h1, h2, tắt lúc nghỉ); bản Fill đáy phẳng như hình gốc.
const HO = (st) => (st === "fill" ? [den("h1", "M14 -1.5H11.5A4 4 0 0 0 7.5 2.5V3.5A4 4 0 0 0 11.5 7.5H14z", AN), den("h2", "M13 -1.5H15.5A4 4 0 0 1 19.5 2.5V3.5A4 4 0 0 1 15.5 7.5H13z", AN)]
  : [den("h1", "M14 -1.5H11.5A4 4 0 0 0 7.5 2.5V3.5A4 4 0 0 0 11.5 7.5H12A2.25 2.25 0 0 0 14 6.28z", AN), den("h2", "M13 -1.5H15.5A4 4 0 0 1 19.5 2.5V3.5A4 4 0 0 1 15.5 7.5H15A2.25 2.25 0 0 1 13 6.28z", AN)]).join("");
const DUR = 880, T = 325, LV = dodai(VIEN);
// Đầu nét bên phải thu xuống khi góc bảng bị kéo lên, để không chạm mắt xích.
const THU = doc(`${T}L 0, ${T + 110}O .7, ${T + 145}L .7, ${T + 330}G 0`, DUR), op = (a, b) => `0L ${a}, 1L ${b}, ${DUR - 2}L ${b}, ${DUR - 1}L ${a}`;
const mat = (o, ra, tx) => ({ o, up: "xich", tx, ...(ra ? { op: op(0, 1) } : {}) });
const TX1 = `185G .36, 195L .36, ${T}F -.8, ${T + 140}L -.74, ${T + 310}G .1, ${T + 440}G 0`, TX2 = `185G -.36, 195L -.36, ${T}F 0, ${T + 140}L 0, ${T + 310}G -.12, ${T + 440}G 0`;
export default {
  y: "Hai mắt xích dồn vào nhau cho chùng xuống rồi giật căng lên, kéo bổng góc phải của tấm bảng, cả giá ngả trên chân trái, chân phải đung đưa khỏi sàn rồi đặt xuống",
  spec: spec(DUR, {
    ...giaBang(DUR, { lat: `40L 0, 210G .9, ${T - 5}L .9, ${T + 110}O -5.6, ${T + 145}L -5.6, ${T + 330}S 1.1, ${T + 465}S 0`, ngang: `40L 0, 210G -.15, ${T - 5}L -.15, ${T + 110}O .55, ${T + 145}L .55, ${T + 330}S 0`, dua: ["0L 0", `${T}L 0, ${T + 145}O .6, ${T + 330}S -.1, ${T + 440}G 0`] }),
    xich: { o: "13.5 3", r: `185G 6.5, 195L 6.5, ${T}F -12, ${T + 140}L -11, ${T + 310}G 2, ${T + 440}G 0`, tx: `185G -.35, 195L -.35, ${T}F -.32, ${T + 140}L -.3, ${T + 310}G -.12, 878L -.12, 879L 0`, ty: `185G .55, 195L .55, ${T}F .68, ${T + 140}L .62, ${T + 310}G .14, 878L .12, 879L 0` },
    m1: mat("11 3", 0, TX1), h1: mat("11 3", 1, TX1), m2: mat("16 3", 0, TX2), h2: mat("16 3", 1, TX2),
    t1: { o: "13 3", up: "xich", tx: `185G .1, 195L .1, ${T}F -.72, ${T + 140}L -.66, ${T + 310}G 0` },
    t2: { o: "14 3", up: "xich", tx: `185G -.1, 195L -.1, ${T}F -.05, ${T + 310}G 0` },
    ...hinhNguyen(DUR),
    vy: { o: "9 1.5", up: "bang", op: op(1, 0) }, vd: { ...khung(DUR, "9 1.5", "bang", (t) => ({ d: THU(t) / LV / 1.01 })), op: op(0, 1) },
  }, { tron: true }),
  ve: veBang({ nen: NEN, to: TO, toD: TOD, kim: false, dong: [NGUYEN, NGUYENT], ho: HO, vienVe: () => net("vy", VIEN) + net("vd", chia(VIEN), 1, AN) }, xich),
};
