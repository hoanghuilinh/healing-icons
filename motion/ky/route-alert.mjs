import { spec, track, net, mang, khoet, den } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
const VONG = "M12 19.6667C16.2341 19.6667 19.6667 16.2341 19.6667 12C19.6667 7.7658 16.2341 4.3333 12 4.3333C7.7658 4.3333 4.3333 7.7658 4.3333 12C4.3333 16.2341 7.7658 19.6667 12 19.6667Z", DIA = "M12 3.3333a8.6667 8.6667 0 1 0 0 17.3334a8.6667 8.6667 0 1 0 0-17.3334Z";
const THAN = "M12 8.3333V12.6667", CHAM = "M12 16.6667a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
/** Vòng tròn treo trên hai đoạn đường như treo trên dây: rung là độ lún của vòng (dãy mốc ty), hai đoạn đường nghiêng theo để đầu trong luôn bám vào sườn vòng, đầu ngoài bị kéo lại (co: mỗi đơn vị lún kéo vào bao nhiêu; sup: đầu ngoài lún theo mấy phần; truot: chỗ bám trượt lên mấy độ mỗi đơn vị lún). */
export const vong2 = (dur, rung, { co, sup, truot }) => {
  const Y = track("ty", rung, dur);
  const doan = (m) => khung(dur, `${m < 0 ? 1.3333 : 22.6667} 12`, undefined, (t) => {
    const y = tai(Y, t), g = (truot * y * Math.PI) / 180, x0 = 10.6667 - co * Math.abs(y), y0 = sup * y, x1 = 7.6667 * Math.cos(g), y1 = y - 7.6667 * Math.sin(g);
    return { tx: -m * co * Math.abs(y), ty: y0, r: (-m * Math.atan2(y1 - y0, x0 - x1) * 180) / Math.PI };
  });
  return { tron: { o: "12 12", ty: rung }, trai: doan(-1), phai: doan(1) };
};
const DUR = 790, T = 290, doan = (c, x = 4.3333) => net("trai", `M1.3333 12H${x}`, c) + net("phai", `M22.6667 12H${24 - x}`, c), trongVong = "M12 4.8a7.2 7.2 0 1 0 0 14.4a7.2 7.2 0 1 0 0-14.4Z", dau = (c) => net("dau", THAN, c) + mang("dau", CHAM, c);
export default {
  y: "Dấu than thu mình nhấc lên rồi gõ mạnh xuống lòng vòng tròn, nện cả vòng lún xuống làm hai đoạn đường hai bên võng theo như dây căng, đường bật vòng nảy ngược lên rồi căng thẳng lại",
  spec: spec(DUR, {
    ...vong2(DUR, `${T}L 0, ${T + 100}O 2.7, ${T + 235}S -1.3, ${T + 360}S .5, ${T + 470}S 0`, { co: 0.17, sup: 0, truot: 1.5 }),
    dau: { o: "12 16.6667", up: "tron", ty: `145O -2.1, 195L -2.1, ${T}F 1, ${T + 110}L 1, ${T + 240}G -.4, ${T + 370}G 0`, sy: `145O .86, 195L .86, ${T}F 1.04, ${T + 55}O .93, ${T + 200}G 1`, sx: `145O .96, 195L .96, ${T}F 1` },
  }, { tron: true }),
  ve: {
    // Đầu tròn của đoạn đường không được ló vào lòng vòng khi đường nghiêng.
    outline: khoet(den("tron", trongVong), doan(1), "l") + net("tron", VONG) + dau(2),
    "outline-duo": mang("tron", VONG, 2, 'opacity=".3"') + khoet(den("tron", trongVong), doan(1), "l") + net("tron", VONG) + dau(1),
    fill: doan(2) + khoet(netDen("dau", THAN) + den("dau", CHAM), mang("tron", DIA), "t"),
    "fill-duo": mang("tron", DIA, 2, 'opacity=".4"') + khoet(den("tron", DIA), doan(1, 7), "t") + dau(1),
  },
};
