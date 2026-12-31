import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const TRUOC = "M14.3333 21.6667C18.384 21.6667 21.6667 18.384 21.6667 14.3333C21.6667 10.2827 18.384 7 14.3333 7C10.2827 7 7 10.2827 7 14.3333C7 18.384 10.2827 21.6667 14.3333 21.6667Z", DIA = "M14.3333 6a8.3333 8.3333 0 1 0 0 16.6667a8.3333 8.3333 0 1 0 0-16.6667";
const SAU = "M12.8852 3.1032C11.9107 2.624 10.8264 2.3333 9.6667 2.3333C5.616 2.3333 2.3333 5.6159 2.3333 9.6667C2.3333 10.8255 2.6241 11.9095 3.1033 12.8844", DIAS = "M9.6667 1.3333a8.3333 8.3333 0 1 0 0 16.6667a8.3333 8.3333 0 1 0 0-16.6667";
const CONG = "M14.3333 17.6667V11M11 14.3333H17.6667";
// Vòng sau tách ra thì lộ thêm cung vốn khuất sau vòng trước. Khi ấy vẽ bằng hai nét cùng phủ trọn cung gốc, mỗi nét dài thêm 29 độ ở một đầu, nên không có mối nối.
const cung = (a, b, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const g = ((a + ((b - a) * i) / n) * Math.PI) / 180, q = `${(9.6667 + 7.3107 * Math.cos(g)).toFixed(3)} ${(9.6667 + 7.3107 * Math.sin(g)).toFixed(3)}`; return i ? `A7.3107 7.3107 0 0 ${b > a ? 1 : 0} ${q}` : `M${q}`; }).join("");
const NUA1 = cung(153.9, 325), NUA2 = cung(296.1, 125);
const nua = { o: "9.6667 9.6667", up: "sau", d: "0L .17, 130L .17, 300O 0, 340G 0, 470F .17", op: "129L 0, 130L 1, 479L 1, 480L 0" };
const sau = (c) => net("goc", SAU, c) + net("nua1", NUA1, c, AN) + net("nua2", NUA2, c, AN);
const RANH = `<path data-part="cong" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${CONG}"/>`;
export default {
  y: "Hai vòng khép sát lấy đà, vòng sau trượt hẳn ra khỏi vòng trước như vừa được nhân bản, khớp lại thì dấu cộng xoay bật một phần tư vòng",
  spec: spec(880, {
    truoc: { o: "14.3333 14.3333", tx: "115O -.2667, 300O 1.2667, 340G 1.2667, 470F -.1067, 640G 0", ty: "115O -.2667, 300O 1.2667, 340G 1.2667, 470F -.1067, 640G 0", s: "480L 1, 570O 1.05, 700G .99, 800G 1" },
    sau: { o: "9.6667 9.6667", tx: "115O .2667, 300O -1.2667, 340G -1.2667, 470F .1067, 640G 0", ty: "115O .2667, 300O -1.2667, 340G -1.2667, 470F .1067, 640G 0" },
    goc: { o: "9.6667 9.6667", up: "sau", op: "0L 1, 130L 1, 131L 0, 478L 0, 479L 1" },
    nua1: nua, nua2: nua,
    cong: { o: "14.3333 14.3333", up: "truoc", deu: 90, r: "300G 0, 410G -20, 580S 95, 690G 88.5, 800G 90", s: "300G 1, 410G .84, 520S 1.16, 580G 1.1, 700G .98, 800G 1" },
  }, { tron: true }),
  ve: {
    outline: sau(2) + net("truoc", TRUOC) + net("cong", CONG, 2),
    "outline-duo": sau(1) + mang("truoc", TRUOC, 2, 'opacity=".3"') + net("truoc", TRUOC) + net("cong", CONG),
    fill: sau(2) + khoet(RANH, mang("truoc", DIA)),
    "fill-duo": mang("truoc", DIA, 2, 'opacity=".4"') + khoet(den("truoc", DIA), mang("sau", DIAS), "s") + net("cong", CONG),
  },
};
