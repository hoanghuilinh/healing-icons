import { spec, net, mang, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo } from "./file.mjs";
const VIEN = "M3.6667 19V5c0-1.4733 1.1933-2.6667 2.6667-2.6667h7.448c.3533 0 .6933.14.9427.3907l5.2187 5.2187c.2507.2507.3907.5893.3907.9427v10.1147c0 1.4733-1.1933 2.6667-2.6667 2.6667H6.3333c-1.4733 0-2.6667-1.1933-2.6667-2.6667Z";
const o = (x, y, w, h) => `M${x} ${y}h${w}v${h}h-${w}z`, X = 9.3333;
// them: răng cuối dài thêm bấy nhiêu xuống dưới nét đáy tờ giấy, để lúc giấy co giãn không hở sọc.
const rang = (f, w, h, y, them = 0) => [0, 1, 2, 3].map((i) => f(`z${i + 1}`, o(i % 2 ? X : +(X - w).toFixed(4), +(y + i * h).toFixed(4), w, i === 3 ? h + them : h))).join("");
/** Bốn răng (z1 trên cùng) chạy dọc: di: [lúc rời, lúc tới đỉnh] của từng răng, cao: quãng chạy lên, sap: [lúc bắt đầu rơi, lúc cài vào]; nay: quãng nẩy lên sau khi cài. */
export const rangChay = (R) => Object.fromEntries(R.map(({ di: [a, b], cao, sap: [c, d], nay }, i) => [`z${i + 1}`, { o: `${X} 16.6667`, up: "than", ty: `${a}L 0, ${b}O ${-cao}, ${c}L ${-cao}, ${d}F 0, ${d + 55}O ${-nay}, ${d + 130}G 0` }]));
export default {
  y: "Bốn răng cài so le chạy vọt lên dọc tờ giấy, răng trên cùng đi trước và cao nhất, rồi rơi xuống cài khớp lần lượt từ dưới lên, mỗi răng khớp vào là tờ giấy bị siết hẹp thêm một nấc, khoá xong thì giấy phồng về",
  spec: spec(900, {
    than: { o: "12 22.6667", sy: "95O .965, 300O 1.025, 380L 1.025, 590G 1.035, 740G .99, 860G 1", sx: "95O 1.03, 300O .99, 385L .99, 430O .965, 437L .965, 465O .94, 472L .94, 500O .915, 510L .915, 585O .885, 630L .885, 760G 1.02, 870G 1" },
    ...gap(900, "95O 1.08, 300O .85, 530L .85, 590O .68, 760G 1.08, 870G 1"),
    ...rangChay([
      { di: [90, 290], cao: 7.5, sap: [295, 503], nay: 0.5 }, { di: [120, 305], cao: 6, sap: [315, 470], nay: 0.45 },
      { di: [150, 320], cao: 4, sap: [330, 435], nay: 0.4 }, { di: [180, 325], cao: 2, sap: [325, 385], nay: 0 },
    ]),
  }, { tron: true }),
  ve: {
    outline: rang((p, d) => mang(p, d, 2), 2.6667, 2, 12.6667, 0.5) + netGoc(1) + net("than", VIEN),
    "outline-duo": nenDuo() + rang((p, d) => mang(p, d), 2.6667, 2, 12.6667, 0.5) + netGoc(1) + net("than", VIEN),
    fill: trangTo(rang((p, d) => den(p, d), 2.3333, 2, 12.6667)),
    "fill-duo": trangDuo() + rang((p, d) => mang(p, d), 2.6667, 2.6667, 12),
  },
};
