import { spec, net, mang, khoet } from "./_dung.mjs";
const KHUNG = "M21 10.5629V6.3333C21 4.8613 19.8067 3.6667 18.3333 3.6667H5.6667C4.1933 3.6667 3 4.8613 3 6.3333V21.6667L8 17.6667", DAY = "M8 17.6667H12.3333";
const NEN = "M5.6667 3.6667H18.3333C19.8067 3.6667 21 4.86 21 6.3333V11.1107C21 11.153 20.9936 11.1942 20.9817 11.2331 20.9013 11.4948 20.5553 11.4543 20.2875 11.3979 19.3285 11.1961 18.2899 11.4674 17.5453 12.212 16.8747 12.8827 16.5879 13.792 16.6851 14.6667H16.3333C14.6765 14.6667 13.3333 16.0099 13.3333 17.6667H8L3 21.6667V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667Z";
const THAN = "M2 6.3333C2 4.3077 3.6411 2.6667 5.6667 2.6667H18.3333C20.3589 2.6667 22 4.3077 22 6.3333V12.424L21.788 12.212C20.6164 11.0404 18.7169 11.0404 17.5453 12.212 16.8747 12.8827 16.5879 13.792 16.6851 14.6667H16.3333C14.6765 14.6667 13.3333 16.0099 13.3333 17.6667 13.3333 18.0173 13.3935 18.3539 13.504 18.6667H8.3508L3.6247 22.4476C3.3245 22.6877 2.9133 22.7345 2.5668 22.568 2.2203 22.4015 2 22.0511 2 21.6667V6.3333Z";
const DAU = "M19.6667 14.3333L23 17.6667L19.6667 21", CAN = "M23 17.6667H16.3333";
const ten = (c) => net("ten", DAU, c) + net("ten", CAN, c), khung = net("than", KHUNG) + net("day", DAY);
// Thân đã khuyết sẵn chỗ mũi tên; thêm một lỗ đi theo tên lúc nó thụt sâu vào lòng (hẹp hơn chỗ khuyết nên lúc nghỉ không lộ), kéo dài sang phải để mép thân không lồi lõm.
const HO = `<path data-part="ten" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="${DAU}${CAN}M20.2 15.1H32M20.2 20H32"/>`;
// Chỗ khuyết gốc gồm hai cung nên thân ngửa ra thì mép gợn: một lỗ tròn đi theo thân, lúc nghỉ nấp gọn trong chỗ khuyết, lúc động nở ra vừa đủ phủ cả hai cung thành một mép trơn.
const TRON = '<path data-part="lo" fill="#000" d="M21 13.13a5.77 5.77 0 1 0 0 11.54a5.77 5.77 0 1 0 0-11.54"/>';
const than = (d, c, them) => khoet(HO + TRON, mang("than", d, c, them));
export const DUR = 900;
/** Nạp tên vào lòng bong bóng rồi bắn ra. rut: phần cạnh đáy rút lại nhường chỗ (0 đến 1). */
export const ban = ({ ten: t, rut, than: b }) => spec(DUR, { ten: { o: "16.3333 17.6667", ...t }, than: { o: "3 21.6667", ...b }, day: { o: "3 21.6667", up: "than", d: rut }, lo: { o: "21 18.9", up: "than", s: "40L 1, 200G 1.352, 620L 1.352, 800G 1" } }, { tron: true });
export default {
  y: "Mũi tên thụt sâu vào lòng bong bóng, cạnh đáy rút lại nhường chỗ như nạp đạn, rồi tên bắn vụt ra bên phải, bong bóng giật ngửa về sau quanh chóp đuôi và cạnh đáy vươn đuổi theo",
  spec: ban({
    ten: { tx: "60G -.35, 250G -4.4, 300L -4.4, 430O -.13, 510L -.13, 640G -1, 800G -.1, 894L -.1, 899L 0", sx: "200G .94, 300L .94, 400G 1, 510L 1, 640G .97, 800G 1" },
    rut: "30G .15, 200G .97, 320L .97, 480O 0",
    than: { r: "250G 2, 300L 2, 440O -7, 500L -7, 670G 1.2, 820G 0", tx: "250G .2, 300L .2, 440O 0" },
  }),
  ve: {
    outline: khung + ten(2),
    "outline-duo": than(NEN, 2, 'opacity=".3"') + khung + ten(1),
    fill: than(THAN) + ten(2),
    "fill-duo": than(THAN, 2, 'opacity=".4"') + ten(1),
  },
};
