import { spec, mang, den } from "./_dung.mjs";
import { gat, veDau } from "./side-profile-heart.mjs";
const DOM = "M11.589 6.9055L10.074 6.3959L9.569 4.8701C9.405 4.3766 8.594 4.3766 8.43 4.8701L7.925 6.3959L6.41 6.9055C6.165 6.9871 6 7.2187 6 7.4786C6 7.7385 6.165 7.9701 6.41 8.0517L7.925 8.5613L8.43 10.0871C8.512 10.3338 8.742 10.5 9 10.5C9.258 10.5 9.487 10.3338 9.57 10.0871L10.075 8.5613L11.59 8.0517C11.835 7.9701 12 7.7385 12 7.4786C12 7.2187 11.834 6.9881 11.589 6.9055Z";
const DUR = 900;
export default {
  y: "Đầu cúi xuống ngẫm nghĩ lúc đốm sáng thu nhỏ, rồi ngẩng phắt lên khi đốm sáng bên trong bùng to xoay một phần tư vòng, như vừa nảy ra ý hay",
  spec: spec(DUR, {
    ...gat(DUR, { r: "170O 5, 215L 5, 430G -12, 480L -12, 665G 1.5, 800G 0", tx: "215L 0, 430G .35, 480L .35, 665G 0" }),
    co: { o: "9 17" },
    dom: { o: "9 7.479", up: "so", deu: 90, r: "170O -20, 225L -20, 475S 97, 630G 88.5, 775G 90", s: "170O .5, 225L .5, 365F 1, 460O 1.2, 505L 1.2, 660G .94, 800G 1" },
  }, { tron: true }),
  ve: veDau((c) => mang("dom", DOM, c), den("dom", DOM)),
};
