import { spec, mang, den } from "./_dung.mjs";
import { gat, veDau } from "./side-profile-heart.mjs";
const DOM = "M15.452 9.2073L13.432 8.5279L12.7587 6.4935C12.54 5.8355 11.4587 5.8355 11.24 6.4935L10.5667 8.5279L8.5467 9.2073C8.22 9.3161 8 9.6249 8 9.9715C8 10.318 8.22 10.6268 8.5467 10.7356L10.5667 11.4151L11.24 13.4495C11.3493 13.7784 11.656 14 12 14C12.344 14 12.6493 13.7784 12.76 13.4495L13.4333 11.4151L15.4533 10.7356C15.78 10.6268 16 10.318 16 9.9715C16 9.6249 15.7787 9.3175 15.452 9.2073Z";
const DUR = 900;
export default {
  y: "Đầu cúi xuống ngẫm nghĩ lúc đốm sáng thu nhỏ, rồi ngẩng phắt lên khi đốm sáng bên trong bùng to xoay một phần tư vòng, như vừa nảy ra ý hay",
  spec: spec(DUR, {
    ...gat(DUR, { r: "170O 5, 215L 5, 430G -12, 480L -12, 665G 1.5, 800G 0", tx: "215L 0, 430G .4667, 480L .4667, 665G 0" }),
    co: { o: "12 22.6667" },
    dom: { o: "12 9.972", up: "so", deu: 90, r: "170O -20, 225L -20, 475S 97, 630G 88.5, 775G 90", s: "170O .5, 225L .5, 365F 1, 460O 1.2, 505L 1.2, 660G .94, 800G 1" },
  }, { tron: true }),
  ve: veDau((c) => mang("dom", DOM, c), den("dom", DOM)),
};
