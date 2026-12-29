import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const TRUOC = "M10.75 16.25C13.788 16.25 16.25 13.788 16.25 10.75C16.25 7.712 13.788 5.25 10.75 5.25C7.712 5.25 5.25 7.712 5.25 10.75C5.25 13.788 7.712 16.25 10.75 16.25Z", DIA = "M10.75 4.5a6.25 6.25 0 1 0 0 12.5a6.25 6.25 0 1 0 0-12.5";
const SAU = "M9.6639 2.32739C8.933 1.96799 8.1198 1.75 7.25 1.75C4.212 1.75 1.75 4.2119 1.75 7.25C1.75 8.1191 1.9681 8.9321 2.3275 9.6633", DIAS = "M7.25 1a6.25 6.25 0 1 0 0 12.5a6.25 6.25 0 1 0 0-12.5";
const CONG = "M10.75 13.25V8.25M8.25 10.75H13.25";
// Vòng sau tách ra thì lộ thêm cung vốn khuất sau vòng trước. Khi ấy vẽ bằng hai nét cùng phủ trọn cung gốc, mỗi nét dài thêm 29 độ ở một đầu, nên không có mối nối.
const cung = (a, b, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const g = ((a + ((b - a) * i) / n) * Math.PI) / 180, q = `${(7.25 + 5.483 * Math.cos(g)).toFixed(3)} ${(7.25 + 5.483 * Math.sin(g)).toFixed(3)}`; return i ? `A5.483 5.483 0 0 ${b > a ? 1 : 0} ${q}` : `M${q}`; }).join("");
const NUA1 = cung(153.9, 325), NUA2 = cung(296.1, 125);
const nua = { o: "7.25 7.25", up: "sau", d: "0L .17, 130L .17, 300O 0, 340G 0, 470F .17", op: "129L 0, 130L 1, 479L 1, 480L 0" };
const sau = (c) => net("goc", SAU, c) + net("nua1", NUA1, c, AN) + net("nua2", NUA2, c, AN);
const RANH = `<path data-part="cong" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${CONG}"/>`;
export default {
  y: "Hai vòng khép sát lấy đà, vòng sau trượt hẳn ra khỏi vòng trước như vừa được nhân bản, khớp lại thì dấu cộng xoay bật một phần tư vòng",
  spec: spec(880, {
    truoc: { o: "10.75 10.75", tx: "115O -.2, 300O .95, 340G .95, 470F -.08, 640G 0", ty: "115O -.2, 300O .95, 340G .95, 470F -.08, 640G 0", s: "480L 1, 570O 1.05, 700G .99, 800G 1" },
    sau: { o: "7.25 7.25", tx: "115O .2, 300O -.95, 340G -.95, 470F .08, 640G 0", ty: "115O .2, 300O -.95, 340G -.95, 470F .08, 640G 0" },
    goc: { o: "7.25 7.25", up: "sau", op: "0L 1, 130L 1, 131L 0, 478L 0, 479L 1" },
    nua1: nua, nua2: nua,
    cong: { o: "10.75 10.75", up: "truoc", deu: 90, r: "300G 0, 410G -20, 580S 95, 690G 88.5, 800G 90", s: "300G 1, 410G .84, 520S 1.16, 580G 1.1, 700G .98, 800G 1" },
  }, { tron: true }),
  ve: {
    outline: sau(2) + net("truoc", TRUOC) + net("cong", CONG, 2),
    "outline-duo": sau(1) + mang("truoc", TRUOC, 2, 'opacity=".3"') + net("truoc", TRUOC) + net("cong", CONG),
    fill: sau(2) + khoet(RANH, mang("truoc", DIA)),
    "fill-duo": mang("truoc", DIA, 2, 'opacity=".4"') + khoet(den("truoc", DIA), mang("sau", DIAS), "s") + net("cong", CONG),
  },
};
