import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const TAM = "M10.798 10.47 8.423 9.084a.613.613 0 0 0-.922.53v2.771c0 .473.514.768.922.53l2.375-1.386a.613.613 0 0 0 0-1.06Z", TAMD = "M11.391 10.35 8.413 8.61c-.52-.304-1.183.06-1.183.65v3.478c0 .59.662.954 1.183.65l2.978-1.738a.749.749 0 0 0 0-1.302";
const THAN = "M1.75 6.75v6.5a2 2 0 0 0 2 2h10.5a2 2 0 0 0 2-2v-6.5", TAY = "M16.25 6.75v-2a2 2 0 0 0-2-2H3.75a2 2 0 0 0-2 2v2z", SOC = ["M8 6.75l2-4", "M4.25 6.75l2-4", "M11.75 6.75l2-4"];
// Bản tô: thanh gõ có sống dưới riêng (y 6 tới 7,5) chồng lên mép trên của bảng, nên lúc bật mở vẫn là một thanh kín.
const TAYT = "M14.25 2H3.75A2.75 2.75 0 0 0 1 4.75V6.75A.75.75 0 0 0 1.75 7.5H16.25A.75.75 0 0 0 17 6.75V4.75A2.75 2.75 0 0 0 14.25 2M3.786 6H2.5V4.75c0-.689.561-1.25 1.25-1.25h1.286zm2.927-2.5h2.073L7.536 6H5.463zM11.285 6H9.212l1.25-2.5h2.073zM15.499 6h-2.536l1.25-2.5h.036c.689 0 1.25.561 1.25 1.25z";
const THANT = "M1.75 6H16.25A.75.75 0 0 1 17 6.75V13.25A2.75 2.75 0 0 1 14.25 16H3.75A2.75 2.75 0 0 1 1 13.25V6.75A.75.75 0 0 1 1.75 6", TAYD = "M7.537 6H4.464l2.003-4h3.076zM13.963 6H17V4.75c0-.969-.5-1.82-1.257-2.31zM14.286 2H11.22L9.216 6h3.071zM3.75 2h1.04L2.787 6H1V4.75A2.75 2.75 0 0 1 3.75 2";
const go = (g) => `110L 0, 295O -${g}, 365G -${g}, 470F 0, 545O -2, 625F 0`;
export default {
  y: "Bảng hạ xuống lấy chỗ, thanh gõ sọc bật mở quanh bản lề bên trái rồi sập đánh cộp, bảng bị đập lún nghiêng, nút phát nghe tiếng gõ thì lao tới",
  spec: spec(860, {
    // Bảng hạ hết khoảng trống phía dưới rồi thanh mới mở; lúc thanh sập thì bảng dâng lên đón, bị đập lún nghiêng về phía đầu thanh.
    root: { o: "9 11", ty: "140O 1.6, 365L 1.6, 470F .45, 545O 1.45, 700G -.25, 820G 0", r: "470L 0, 545O 3, 700G -.7, 820G 0" },
    tay: { o: "1.75 6.75", r: go(16.2) }, tayd: { o: "1 6", r: go(15) },
    // Mép trên của bảng: lúc nghỉ trùng khít mép dưới của thanh, chỉ cần khi thanh rời ra.
    mep: { o: "9 6.75", op: "0L 0, 108L 0, 109L 1, 630L 1, 631L 0" },
    play: { o: "7.5 11", tx: "150O -.5, 520L -.5, 620O 1.3, 660G 1.3, 800G 0", sx: "150O .9, 520L .9, 600O 1.1, 660G 1, 800G 1" },
  }, { tron: true }),
  ve: {
    outline: mang("play", TAM, 2) + net("than", THAN) + net("mep", "M1.75 6.75h14.5", 1, AN) + net("tay", TAY) + SOC.map((d) => net("tay", d)).join(""),
    "outline-duo": mang("tay", TAY, 2, 'opacity=".3"') + mang("play", TAM) + net("than", THAN) + net("mep", "M1.75 6.75h14.5", 1, AN) + net("tay", TAY) + SOC.map((d) => net("tay", d)).join(""),
    fill: khoet(den("play", TAM), mang("than", THANT)) + mang("tay", TAYT, 1, 'fill-rule="evenodd"'),
    "fill-duo": mang("than", "M17 6v7.25A2.75 2.75 0 0 1 14.25 16H3.75A2.75 2.75 0 0 1 1 13.25V6z", 2, 'opacity=".4"') + mang("tayd", TAYD) + mang("play", TAMD),
  },
};
