import { spec, mang, khoet, den } from "./_dung.mjs";
import { batThan, bongBong } from "./chat-bubble-check.mjs";
const tron = (r) => `M14 ${10.5 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
const VAI = "M16.1011 17H11.899C11.4923 17 11.1085 16.8013 10.8717 16.4683C10.6393 16.1407 10.5787 15.7207 10.7096 15.3453C11.1979 13.943 12.5201 13.0001 14.0001 13.0001C15.4801 13.0001 16.8023 13.943 17.2911 15.3458C17.4215 15.7208 17.361 16.1407 17.1286 16.4684C16.8918 16.8014 16.5078 17 16.1011 17Z";
// Bản tô: lỗ 1,5 đi theo người, thêm lỗ hẹp hơn đi theo thân để không lòi mảnh nhọn lúc người thụt xuống.
const HO = den("dau", tron(3)) + den("vai", VAI, 'stroke="#000" stroke-width="3"') + den("than", tron(2.7)) + den("than", VAI, 'stroke="#000" stroke-width="2.4"') + den("than", "M14 10.5H18V15H14z");
export default {
  y: "Người nhỏ cúi đầu rụt vai rồi ngẩng phắt lên, vai hạ xuống, hích bong bóng bật ngửa quanh đỉnh đuôi rồi rơi về",
  spec: spec(880, {
    dau: { o: "14 10.5", ty: "160G 1.15, 210G 1.15, 390G -1.4, 450G -1.4, 620O .1, 760G 0", tx: "160G -.5, 210G -.5, 390G 0" },
    vai: { o: "14 17", ty: "160G .75, 210G .75, 390G .3, 450G .3, 620G 0", sy: "160G 1.06, 210G 1.06, 390G .85, 450G .85, 620O 1, 760G 1" },
    than: batThan(265),
  }, { tron: true }),
  // Vai luôn bị khoét cách đầu gần 1 đơn vị (đúng khe lúc nghỉ) nên cúi sâu vẫn thấy rõ đầu và vai.
  ve: bongBong({
    khung: "M15.75 7.1844V4.75C15.75 3.646 14.855 2.75 13.75 2.75H4.25C3.145 2.75 2.25 3.646 2.25 4.75V16.25L6 13.25H9.27359",
    nen: "M4.25 2.75H13.75C14.855 2.75 15.75 3.645 15.75 4.75V7.42905C15.75 7.64948 15.6082 7.95746 15.4139 7.85342C14.9926 7.62789 14.5112 7.5 14 7.5C12.3432 7.5 11 8.84312 11 10.5C11 11.1184 11.1871 11.6931 11.5078 12.1706C10.8609 12.5455 10.3009 13.064 9.87584 13.691L6 13.6387L2.25 16.25V4.75C2.25 3.645 3.145 2.75 4.25 2.75Z",
    ho: HO,
    phu: (c) => khoet(den("dau", tron(2.42)), mang("vai", VAI, c), "v") + mang("dau", tron(1.5), c),
  }),
};
