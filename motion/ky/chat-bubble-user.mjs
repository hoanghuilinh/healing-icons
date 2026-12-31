import { spec, mang, khoet, den } from "./_dung.mjs";
import { batThan, bongBong } from "./chat-bubble-check.mjs";
const tron = (r) => `M18.6667 ${14 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
const VAI = "M21.4681 22.6667H15.8653C15.3231 22.6667 14.8113 22.4017 14.4956 21.9577C14.1857 21.5209 14.1049 20.9609 14.2795 20.4604C14.9305 18.5907 16.6935 17.3335 18.6668 17.3335C20.6401 17.3335 22.4031 18.5907 23.0548 20.4611C23.2287 20.9611 23.148 21.5209 22.8381 21.9579C22.5224 22.4019 22.0104 22.6667 21.4681 22.6667Z";
// Bản tô: lỗ 1,5 đi theo người, thêm lỗ hẹp hơn đi theo thân để không lòi mảnh nhọn lúc người thụt xuống.
const HO = den("dau", tron(4)) + den("vai", VAI, 'stroke="#000" stroke-width="4"') + den("than", tron(3.6)) + den("than", VAI, 'stroke="#000" stroke-width="3.2"') + den("than", "M18.6667 14H24V20H18.6667z");
export default {
  y: "Người nhỏ cúi đầu rụt vai rồi ngẩng phắt lên, vai hạ xuống, hích bong bóng bật ngửa quanh đỉnh đuôi rồi rơi về",
  spec: spec(880, {
    dau: { o: "18.6667 14", ty: "160G 1.5333, 210G 1.5333, 390G -1.4667, 450G -1.4667, 620O .1333, 760G 0", tx: "160G -.6667, 210G -.6667, 390G 0" },
    vai: { o: "18.6667 22.6667", ty: "160G 1, 210G 1, 390G .1333, 450G .1333, 620G 0", sy: "160G 1.06, 210G 1.06, 390G .93, 450G .93, 620O 1, 760G 1" },
    than: batThan(265),
  }, { tron: true }),
  // Vai luôn bị khoét cách đầu gần 1 đơn vị (đúng khe lúc nghỉ) nên cúi sâu vẫn thấy rõ đầu và vai.
  ve: bongBong({
    khung: "M21 9.5792V6.3333C21 4.8613 19.8067 3.6667 18.3333 3.6667H5.6667C4.1933 3.6667 3 4.8613 3 6.3333V21.6667L8 17.6667H12.3648",
    nen: "M5.6667 3.6667H18.3333C19.8067 3.6667 21 4.86 21 6.3333V9.9054C21 10.1993 20.8109 10.6099 20.5519 10.4712C19.9901 10.1705 19.3483 10 18.6667 10C16.4576 10 14.6667 11.7908 14.6667 14C14.6667 14.8245 14.9161 15.5908 15.3437 16.2275C14.4812 16.7273 13.7345 17.4187 13.1678 18.2547L8 18.1849L3 21.6667V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667Z",
    ho: HO,
    phu: (c) => khoet(den("dau", tron(3.2267)), mang("vai", VAI, c), "v") + mang("dau", tron(2), c),
  }),
};
