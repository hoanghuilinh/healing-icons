import { canCaoSu } from "../ky/window-resize-x.mjs";
export default {
  y: "Cán tấm cao su: hai mũi tên chụm vào lấy đà rồi thúc ra tì vào hai vách, vách vồng lên chịu một nhịp, rồi chạy vèo theo tay đẩy ra hẳn ngoài khung, cửa sổ kéo dài ngoẵng nên bẹt hẳn xuống, hai mép trên dưới thắt lại, buông ra thì tấm co phắt về cao vống lên rồi yên",
  ...canCaoSu(1020, { khe: 0.85, ti: 0.4,
    mui: "145S -1.2, 190L -1.2, 290O 2, 455S 5.8, 590L 5.8, 800S -.6, 940S 0", rong: "300L 0, 460S 4.3, 595L 4.3, 790S -.85, 940S 0", vong: "235L 0, 290O .9, 305L .9, 390S 0",
    cao: -0.5, eo: 0.16, cup: "190L 0, 290O -8, 385S 8, 590L 8, 790S 0", nac: 0.45, bac: [0, 0.4, 0.9, 1.6, 2.5, 3.5, 4.5],
  }),
};
