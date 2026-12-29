import { spec, net, mang, khoet, den } from "./_dung.mjs";
const THE = "M3.75 14.25L14.25 14.25C15.3546 14.25 16.25 13.3546 16.25 12.25V5.75C16.25 4.64543 15.3546 3.75 14.25 3.75L3.75 3.75C2.64543 3.75 1.75 4.64543 1.75 5.75L1.75 12.25C1.75 13.3546 2.64543 14.25 3.75 14.25Z";
const DAI = "M1.75 7.25H16.25", S1 = "M4.25 11.25H7.25", S2 = "M12.75 11.25H13.75";
const K1 = "M3.5 11.25C3.5 10.8358 3.83579 10.5 4.25 10.5H7.25C7.66421 10.5 8 10.8358 8 11.25C8 11.6642 7.66421 12 7.25 12H4.25C3.83579 12 3.5 11.6642 3.5 11.25Z", K2 = "M12 11.25C12 10.8358 12.3358 10.5 12.75 10.5H13.75C14.1642 10.5 14.5 10.8358 14.5 11.25C14.5 11.6642 14.1642 12 13.75 12H12.75C12.3358 12 12 11.6642 12 11.25Z";
// Chỗ đầu đọc đang chạm vào dải từ: một quãng dài 5, lúc nghỉ nằm ngoài thẻ nên không thấy; chạy qua xong thì vòng xuống dưới thẻ về chỗ cũ.
const VET = "M18 6h5v2.5h-5z", VETK = "M18 5.6h5v3.3h-5z";
const so = (c) => net("so", S1, c) + net("so", S2, c);
export default {
  y: "Thẻ giơ lên một bên rồi quẹt dứt khoát qua máy theo một đường cong, đầu đọc chạy dọc dải từ, dãy số trượt trễ theo sau, rồi thẻ về chỗ",
  spec: spec(880, {
    root: { o: "9 9", tx: "170O -.45, 390F .35, 480G .3, 690G -.1, 840G 0", ty: "170O -1.1, 280F 1.6, 390O -1.2, 480G -1, 690G .2, 840G 0", r: "170O 7, 390F -10.5, 480G -9.5, 690G 1.5, 840G 0" },
    vet: { o: "9 7.25", tx: "190G 0, 430S -23, 480L -23, 620L 0", ty: "430L 0, 480L 20, 620L 20, 670L 0" },
    so: { o: "9 11.25", tx: "170O .4, 230L .4, 340F -.9, 470O .5, 700G -.1, 860G 0" },
  }, { tron: true }),
  ve: {
    outline: khoet(den("vet", VET), net("the", DAI, 2)) + net("the", THE) + so(2),
    "outline-duo": mang("the", "M14.25 14.25H3.75C2.64543 14.25 1.75 13.3546 1.75 12.25V7.25H16.25V12.25C16.25 13.3546 15.3546 14.25 14.25 14.25Z", 2, 'opacity=".3"') + khoet(den("vet", VET), net("the", DAI)) + net("the", THE) + so(1),
    fill: khoet(den("the", "M-20-20h58v58h-58zM1 5.5h16v3.5H1z", 'fill-rule="evenodd"'), mang("vet", VETK), "v") + mang("the", "M17,5.75c0-1.517-1.233-2.75-2.75-2.75H3.75c-1.517,0-2.75,1.233-2.75,2.75v.75H17v-.75Z", 2) + khoet(den("so", K1) + den("so", K2), mang("the", "M1 12.25c0 1.517 1.233 2.75 2.75 2.75H14.25c1.517 0 2.75-1.233 2.75-2.75V8H1z")),
    "fill-duo": mang("the", "M3.75 3C2.23079 3 1 4.23079 1 5.75V12.25C1 13.7692 2.23079 15 3.75 15H14.25C15.7692 15 17 13.7692 17 12.25V5.75C17 4.23079 15.7692 3 14.25 3H3.75Z", 2, 'opacity=".4"') + khoet(den("vet", VET), mang("the", "M17 6.5H1V8H17V6.5Z")) + mang("so", K1) + mang("so", K2),
  },
};
