import { spec } from "./_td.mjs";
import goc, { thangMay } from "../ky/arrow-up-down-trail.mjs";
const DUR = 1200;
export default {
  y: "Hai thang máy đối trọng chạy hai tầng: lấy đà ngược, cái vọt lên cái tụt xuống một tầng rồi khựng nhún trên cáp, chấm vệt nhảy theo kịp thì cả hai lại chạy tiếp tầng nữa ra khỏi khung, hai chấm nhảy bước thứ hai, rồi cùng trôi về",
  spec: spec(DUR, thangMay(DUR, {
    len: { mui: "150S -2.4, 165L -2.4, 265F 1, 305O 1.7, 355S 1, 430L 1, 540F 4.8, 585O 5.6, 680S 5, 740L 5, 980S -.8, 1130S 0", duoi: "150S -1.2, 185L -1.2, 290F .8, 330O 1.5, 380S 1, 450L 1, 575F 3.6, 625O 4.5, 740L 4.5, 1000S -.8, 1140S 0", cup: "165L 0, 250F 9, 310O -7, 400S 0, 440L 0, 530F 10, 595O -9, 740S -3, 920S 0" },
    xuong: { mui: "185S -2.4, 200L -2.4, 300F 1, 340O 1.7, 390S 1, 465L 1, 575F 4.8, 620O 5.6, 715S 5, 775L 5, 1015S -.8, 1165S 0", duoi: "185S -1.2, 220L -1.2, 325F .8, 365O 1.5, 415S 1, 485L 1, 610F 3.6, 660O 4.5, 775L 4.5, 1035S -.8, 1175S 0", cup: "200L 0, 285F 9, 345O -7, 435S 0, 475L 0, 565F 10, 630O -9, 775S -3, 955S 0" },
    vet1: "165S .6, 235L .6, 335F -1.3, 375O -2, 440S -1, 500L -1, 600F -4.2, 650O -5.4, 750S -4.4, 1020S .6, 1150S 0", vet2: "200S -.6, 270L -.6, 370F 1.3, 410O 2, 475S 1, 535L 1, 635F 4.2, 685O 5.4, 785S 4.4, 1055S -.6, 1185S 0",
  }), { tron: true }),
  ve: goc.ve,
};
