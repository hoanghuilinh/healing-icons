import { spec } from "./_dung.mjs";
import { veKhien, hoKhien, gioKhien } from "./file-shield.mjs";
import { nguoiRut, vaiRut } from "./user-pin.mjs";
const DUR = 880, T = 345;
const CO = { sy: `${T}L 1, 440O .91, 525L .91, 690G 1.02, 820G 1`, sx: `${T}L 1, 440O 1.03, 525L 1.03, 690G 1` };
export default {
  y: "Khiên thu lùi ngả ra sau rồi giơ phắt lên chắn và dừng gấp, người thụp xuống rụt cổ núp sau khiên, khiên hạ về thì người ngẩng lên",
  spec: spec(DUR, {
    khien: gioKhien(DUR, 19.3333, 14.334, T, { len: 1.4667, ngang: -0.6667 }),
    than: { o: "12 22.6667", ty: `${T}L 0, 440O .8, 525L .8, 690G -.2667, 820G 0`, tx: `${T}L 0, 440O -1, 525L -1, 690G .1333, 820G 0` },
    // Đầu nét vai rụt lại lúc dấu tới gần, khe giữ trên 0,6.
    ...vaiRut(DUR, "190L 0, 330G .35, 560L .35, 690G 0", CO),
    // Chỗ khuyết sẵn của vai ở lại dưới khiên khi người né sang trái, để mép vai liền một đường.
    khe: { o: "12 22.6667", up: "than", tx: `${T}L 0, 440O 1.2, 525L 1.2, 690G 0` },
    mat: { o: "12 6", up: "than", ty: `${T}L 0, 460O 1.2, 535L 1.2, 705G -.2667, 835G 0`, tx: `${T}L 0, 460O 1.1333, 535L 1.1333, 705G 0` },
  }, { tron: true }),
  ve: nguoiRut({
    vai: "M12.9573 13.0671C12.6439 13.0255 12.3251 13.0007 12 13.0007C8.5987 13.0007 5.6813 15.0407 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6876C7.2704 21.1977 9.4117 21.6557 11.9386 21.6635",
    than: "M10.2648 13.1819C7.6273 13.7416 5.4549 15.5517 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6876C7.2704 21.1977 9.4117 21.6557 11.9386 21.6635",
    dau: "M10.2648 13.1819C10.8244 13.0631 11.4048 13.0007 12 13.0007C12.3251 13.0007 12.6439 13.0255 12.9573 13.0671",
    ho: hoKhien(19.3333, 14.334) + hoKhien(19.3333, 14.334, "khe", 0.16) }, (c) => veKhien(19.3333, 14.334, c)),
};
