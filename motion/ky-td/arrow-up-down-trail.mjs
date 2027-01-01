import { spec } from "./_td.mjs";
import goc, { thangMay } from "../ky/arrow-up-down-trail.mjs";
const DUR = 1200;
export default {
  y: "Hai thang máy đối trọng chạy hai tầng: lấy đà ngược, cái vọt lên cái tụt xuống một tầng rồi khựng nhún trên cáp, chấm vệt nhảy theo kịp thì cả hai lại chạy tiếp tầng nữa ra khỏi khung, hai chấm nhảy bước thứ hai, rồi cùng trôi về",
  spec: spec(DUR, thangMay(DUR, {
    len: { mui: "150S -2.4, 165L -2.4, 265F 1.9, 305O 2.6, 355S 1.9, 430L 1.9, 540F 5.3, 585O 6.2, 680S 5.5, 740L 5.5, 980S -.8, 1130S 0", duoi: "150S -1.2, 185L -1.2, 285F 1.6, 330O 2.4, 380S 1.9, 450L 1.9, 575F 4.2, 625O 5, 740L 5, 1000S -.8, 1140S 0", cup: "165L 0, 250F 9, 310O -7, 400S 0, 440L 0, 530F 10, 595O -9, 740S -3, 920S 0" },
    xuong: { mui: "185S -2.4, 200L -2.4, 300F 1.9, 340O 2.6, 390S 1.9, 465L 1.9, 575F 5.3, 620O 6.2, 715S 5.5, 775L 5.5, 1015S -.8, 1165S 0", duoi: "185S -1.2, 220L -1.2, 320F 1.6, 365O 2.4, 415S 1.9, 485L 1.9, 610F 4.2, 660O 5, 775L 5, 1035S -.8, 1175S 0", cup: "200L 0, 285F 9, 345O -7, 435S 0, 475L 0, 565F 10, 630O -9, 775S -3, 955S 0" },
    vet1: "165S .6, 220L .6, 315F -2.1, 370O -2.9, 440S -1.9, 500L -1.9, 600F -4.8, 650O -5.9, 750S -5, 1020S .6, 1150S 0", vet2: "200S -.6, 255L -.6, 350F 2.1, 405O 2.9, 475S 1.9, 535L 1.9, 635F 4.8, 685O 5.9, 785S 5, 1055S -.6, 1185S 0",
  }), { tron: true }),
  ve: goc.ve,
};
