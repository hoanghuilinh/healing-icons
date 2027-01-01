import goc, { ban } from "../ky/circle-half-arrow-left.mjs";
export default {
  y: "Như giương cung hai nấc: mũi tên bị kéo lùi một nấc, nghỉ lấy hơi, rồi kéo sâu hết cỡ làm cánh cung cong gập, buông phựt: cánh cung bật ngược ra, tên phóng xa lôi cả cung chồm theo, cánh cung rung mấy cái rồi trôi về",
  spec: ban(1180, {
    ten: {
      mui: "190S -2.2, 235L -2.2, 415S -4.7, 465L -4.9, 630S 6, 680L 6, 960S -.35, 1120G 0",
      duoi: "190S -1.6, 235L -1.6, 415S -3.4, 465L -3.6, 630S 4.4, 680S 6, 960S -.35, 1120G 0",
      xoe: "190S -5, 235L -5, 415S -10, 465L -11, 630S -5, 680S 4, 960S 0, 1120G 0",
    },
    cung: {
      cup: "190S 11, 235L 11, 415S 23, 465L 24, 595S -14, 640L -14, 770S 8, 900S -4, 1040S 0",
      dat: "190S .2, 235L .2, 415S .6, 465L .7, 630S 3.85, 680L 3.85, 960S -.3, 1120G 0",
      nen: { ngang: "190S -.12, 235L -.12, 415S -.24, 465L -.25, 595S .02, 640L .02, 770S -.1, 900S .02, 1040S 0" },
    },
  }),
  ve: goc.ve,
};
