import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const TAM = "M14.3973 13.96 11.2307 12.112a.8173.8173 0 0 0-1.2293.7067v3.6947c0 .6307.6853 1.024 1.2293.7067l3.1667-1.848a.8173.8173 0 0 0 0-1.4133Z", TAMD = "M15.188 13.8 11.2173 11.48c-.6933-.4053-1.5773.08-1.5773.8667v4.6373c0 .7867.8827 1.272 1.5773.8667l3.9707-2.3173a.9987.9987 0 0 0 0-1.736";
const THAN = "M2.3333 9v8.6667a2.6667 2.6667 0 0 0 2.6667 2.6667h14a2.6667 2.6667 0 0 0 2.6667-2.6667v-8.6667", TAY = "M21.6667 9v-2.6667a2.6667 2.6667 0 0 0-2.6667-2.6667H5a2.6667 2.6667 0 0 0-2.6667 2.6667v2.6667z", SOC = ["M10.6667 9l2.6667-5.3333", "M5.6667 9l2.6667-5.3333", "M15.6667 9l2.6667-5.3333"];
// Bản tô: thanh gõ có sống dưới riêng (y 6 tới 7,5) chồng lên mép trên của bảng, nên lúc bật mở vẫn là một thanh kín.
const TAYT = "M19 2.6667H5A3.6667 3.6667 0 0 0 1.3333 6.3333V9A1 1 0 0 0 2.3333 10H21.6667A1 1 0 0 0 22.6667 9V6.3333A3.6667 3.6667 0 0 0 19 2.6667M5.048 8H3.3333V6.3333c0-.9187.748-1.6667 1.6667-1.6667h1.7147zm3.9027-3.3333h2.764L10.048 8H7.284zM15.0467 8H12.2827l1.6667-3.3333h2.764zM20.6653 8h-3.3813l1.6667-3.3333h.048c.9187 0 1.6667.748 1.6667 1.6667z";
const THANT = "M2.3333 8H21.6667A1 1 0 0 1 22.6667 9V17.6667A3.6667 3.6667 0 0 1 19 21.3333H5A3.6667 3.6667 0 0 1 1.3333 17.6667V9A1 1 0 0 1 2.3333 8", TAYD = "M10.0493 8H5.952l2.6707-5.3333h4.1013zM18.6173 8H22.6667V6.3333c0-1.292-.6667-2.4267-1.676-3.08zM19.048 2.6667H14.96L12.288 8h4.0947zM5 2.6667h1.3867L3.716 8H1.3333V6.3333A3.6667 3.6667 0 0 1 5 2.6667";
const go = (g) => `110L 0, 295O -${g}, 365G -${g}, 470F 0, 545O -2, 625F 0`;
export default {
  y: "Bảng hạ xuống lấy chỗ, thanh gõ sọc bật mở quanh bản lề bên trái rồi sập đánh cộp, bảng bị đập lún nghiêng, nút phát nghe tiếng gõ thì lao tới",
  spec: spec(860, {
    // Bảng hạ hết khoảng trống phía dưới rồi thanh mới mở; lúc thanh sập thì bảng dâng lên đón, bị đập lún nghiêng về phía đầu thanh.
    root: { o: "12 14.6667", ty: "140O 2.1333, 365L 2.1333, 470F .6, 545O 1.9333, 700G -.3333, 820G 0", r: "470L 0, 545O 3, 700G -.7, 820G 0" },
    tay: { o: "2.3333 9", r: go(16.2) }, tayd: { o: "1.3333 8", r: go(15) },
    // Mép trên của bảng: lúc nghỉ trùng khít mép dưới của thanh, chỉ cần khi thanh rời ra.
    mep: { o: "12 9", op: "0L 0, 108L 0, 109L 1, 630L 1, 631L 0" },
    play: { o: "10 14.6667", tx: "150O -.6667, 520L -.6667, 620O 1.7333, 660G 1.7333, 800G 0", sx: "150O .9, 520L .9, 600O 1.1, 660G 1, 800G 1" },
  }, { tron: true }),
  ve: {
    outline: mang("play", TAM, 2) + net("than", THAN) + net("mep", "M2.3333 9h19.3333", 1, AN) + net("tay", TAY) + SOC.map((d) => net("tay", d)).join(""),
    "outline-duo": mang("tay", TAY, 2, 'opacity=".3"') + mang("play", TAM) + net("than", THAN) + net("mep", "M2.3333 9h19.3333", 1, AN) + net("tay", TAY) + SOC.map((d) => net("tay", d)).join(""),
    fill: khoet(den("play", TAM), mang("than", THANT)) + mang("tay", TAYT, 1, 'fill-rule="evenodd"'),
    "fill-duo": mang("than", "M22.6667 8v9.6667A3.6667 3.6667 0 0 1 19 21.3333H5A3.6667 3.6667 0 0 1 1.3333 17.6667V8z", 2, 'opacity=".4"') + mang("tayd", TAYD) + mang("play", TAMD),
  },
};
