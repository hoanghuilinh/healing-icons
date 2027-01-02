import { canCaoSu } from "../ky/window-resize-x.mjs";
export default {
  y: "Cán tấm cao su: hai mũi tên chụm vào lấy đà rồi thúc ra tì vào hai vách, vách vồng lên chịu một nhịp, rồi chạy vèo theo tay đẩy ra hẳn ngoài khung, cửa sổ kéo dài ngoẵng nên bẹt hẳn xuống, hai mép trên dưới thắt lại, buông ra thì tấm co phắt về cao hơn một chút rồi yên",
  ...canCaoSu(1020, { khe: 0.85, ti: 0.4,
    mui: "145S -1.2, 190L -1.2, 290O 2, 450S 4.75, 540L 4.75, 765S -.6, 920S 0", rong: "275L 0, 450S 3.6, 545L 3.6, 755S -.8, 940S 0", vong: "200L 0, 255O .9, 290L .9, 410S 0",
    cao: -0.5, eo: 0.16, cup: "190L 0, 290O -8, 385S 8, 545L 8, 755S 0", nac: 0.3, bac: [0, 0.7, 1.6, 2.6, 3.6],
  }),
};
